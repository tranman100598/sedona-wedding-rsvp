import React, { useState, useEffect, useRef, useMemo } from 'react';
import { getHouseholdByCode, lookupHousehold } from '../lib/api.js';
import { playSealChime, startAmbientMelody } from '../lib/ambientAudio.js';
import { DoubleHappinessSeal, EventIllustration } from './Illustrations.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';
import { QuickRsvp } from './QuickRsvp.jsx';

const TARGET_WEDDING_MS = new Date('2026-10-17T16:15:00-07:00').getTime();

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function RevealBlock({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function LiveCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, TARGET_WEDDING_MS - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);

  return (
    <div className="journey-countdown" aria-label="Countdown to wedding">
      <div className="jcd-unit">
        <strong>{days}</strong>
        <span>Days</span>
      </div>
      <span className="jcd-sep">·</span>
      <div className="jcd-unit">
        <strong>{hours}</strong>
        <span>Hrs</span>
      </div>
      <span className="jcd-sep">·</span>
      <div className="jcd-unit">
        <strong>{mins}</strong>
        <span>Min</span>
      </div>
    </div>
  );
}

export function TlaquepaqueJourney({
  wedding,
  events,
  copy,
  lang,
  setLang,
  initialCode = '',
  startUnlocked = false,
  session,
  onOpenAuth,
  onGoHub,
  onAccountCreated,
  onNotify,
  onMusicStarted,
  onOpenAdmin,
}) {
  // 'locked' | 'opening' | 'entering' | 'unlocked'
  const [gateState, setGateState] = useState(startUnlocked ? 'unlocked' : 'locked');
  const [codeInput, setCodeInput] = useState(initialCode || '');
  const [unlocking, setUnlocking] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [unlockedHousehold, setUnlockedHousehold] = useState(null);

  // Scroll-scrubbed progress 0 -> 1 across the Tlaquepaque stroll
  const [scrollP, setScrollP] = useState(0);
  const [activeStop, setActiveStop] = useState('gate'); // gate | patio | paseo | rsvp
  const [openEventId, setOpenEventId] = useState(null);

  const codeInputRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    if (initialCode) {
      setCodeInput(initialCode);
    }
  }, [initialCode]);

  // Clean up animation timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  // Lock body scroll while the front envelope is still sealed
  useEffect(() => {
    if (gateState === 'locked' || gateState === 'opening' || gateState === 'entering') {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateState]);

  // Smooth rAF scroll progress tracker once inside Tlaquepaque
  useEffect(() => {
    if (gateState !== 'unlocked') {
      setScrollP(0);
      return undefined;
    }

    let rafId = null;
    const measure = () => {
      rafId = null;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = clamp(window.scrollY / maxScroll, 0, 1);
      setScrollP(p);

      if (p < 0.22) setActiveStop('gate');
      else if (p < 0.52) setActiveStop('patio');
      else if (p < 0.78) setActiveStop('paseo');
      else setActiveStop('rsvp');
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [gateState]);

  // Determine personalized visible events based on whether the unlocked invite includes Chapel
  const visibleEvents = useMemo(() => {
    if (unlockedHousehold?.invitedEvents?.length) {
      return events.filter((ev) => unlockedHousehold.invitedEvents.includes(ev.id));
    }
    return events.filter((ev) => ev.defaultInvited !== false);
  }, [events, unlockedHousehold]);

  const isChapelInvitee = Boolean(unlockedHousehold?.invitedEvents?.includes('chapel'));

  function launchWalkthroughSequence(householdObj) {
    setUnlockedHousehold(householdObj || null);
    setCodeError('');

    playSealChime();
    if (startAmbientMelody()) {
      onMusicStarted?.();
    }

    setGateState('opening');

    const t1 = setTimeout(() => {
      setGateState('entering');
    }, 980);

    const t2 = setTimeout(() => {
      setGateState('unlocked');
      window.scrollTo({ top: 0 });
    }, 2350);

    timersRef.current = [t1, t2];
  }

  async function handleUnlockWithCode(e, overrideCode) {
    if (e) e.preventDefault();
    if (gateState !== 'locked' || unlocking) return;

    const raw = (overrideCode ?? codeInput).trim();
    if (!raw) {
      setCodeError('Enter your invite code below, try a sample code, or tap "Open without a code".');
      codeInputRef.current?.focus();
      return;
    }

    setCodeError('');
    setUnlocking(true);
    try {
      // Try exact invite code first, then smart name/code search
      let found = null;
      try {
        const byCode = await getHouseholdByCode(raw.toUpperCase());
        found = byCode.household;
      } catch {
        const searched = await lookupHousehold(raw);
        if (searched.matches?.length >= 1) {
          found = searched.matches[0];
        }
      }

      if (!found) {
        setCodeError('Code not found — double-check your invite code (or try JADE26 / SUNSET26).');
        return;
      }

      setCodeInput(found.inviteCode);
      launchWalkthroughSequence(found);
    } catch (err) {
      setCodeError(err.message || 'Could not verify code. Try again.');
    } finally {
      setUnlocking(false);
    }
  }

  function handleOpenWithoutCode() {
    if (gateState !== 'locked' || unlocking) return;
    launchWalkthroughSequence(null);
  }

  function handleReplayEnvelope() {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    window.scrollTo({ top: 0 });
    setScrollP(0);
    setGateState('locked');
  }

  function jumpToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Computed parallax & scene cross-fade opacities driven smoothly by scrollP (0 -> 1)
  const isEntering = gateState === 'entering';
  const isUnlocked = gateState === 'unlocked';

  // Sedona sunset -> twilight blend factor (0 = warm golden hour, 1 = deep twilight)
  const twilightOpacity = isUnlocked ? clamp((scrollP - 0.42) / 0.44, 0, 1) : 0;
  const sunsetOpacity = isUnlocked ? clamp((scrollP - 0.14) / 0.38, 0, 1) : 0;

  // Scene A (Front Archway & Campanario): zooms forward as you enter & clears out as you scroll into Patio del Norte
  const archScale =
    gateState === 'locked'
      ? 0.98
      : gateState === 'opening'
        ? 1.04
        : isEntering
          ? 1.38
          : 1.18 + scrollP * 1.15;
  const archOpacity = isUnlocked ? clamp(1 - (scrollP - 0.14) / 0.24, 0, 1) : 1;

  // Scene B (Patio del Norte Fountain & Adobe Colonnade): blooms in 0.15 -> 0.34, stays scenic, gently fades 0.62 -> 0.80
  const patioFadeIn = isUnlocked ? clamp((scrollP - 0.12) / 0.22, 0, 1) : 0;
  const patioFadeOut = isUnlocked ? clamp(1 - (scrollP - 0.6) / 0.2, 0, 1) : 1;
  const patioOpacity = patioFadeIn * patioFadeOut;
  const patioScale = 0.94 + clamp((scrollP - 0.12) / 0.65, 0, 1) * 0.24;

  // Scene C (Lantern-Lit Twilight Courtyard & Sparklers): emerges smoothly 0.56 -> 0.78 and frames the RSVP Pavilion
  const lanternOpacity = isUnlocked ? clamp((scrollP - 0.54) / 0.24, 0, 1) : 0;
  const lanternScale = 0.95 + clamp((scrollP - 0.54) / 0.46, 0, 1) * 0.12;

  // Foreground Sycamore Greenery: parts dramatically open on unlock & subtly breathes as you stroll
  const greeneryShift =
    gateState === 'locked'
      ? 0
      : gateState === 'opening'
        ? 7
        : isEntering
          ? 64
          : 54 + Math.sin(scrollP * Math.PI * 2) * 8;
  const greeneryOpacity = isUnlocked ? 0.56 - scrollP * 0.16 : isEntering ? 0.48 : 0.94;

  // Sedona red rock canyon scale (distant parallax)
  const sedonaScale =
    gateState === 'locked' ? 1 : gateState === 'opening' ? 1.03 : 1.08 + scrollP * 0.12;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${wedding.venueName}, ${wedding.venueAddress}`,
  )}`;
  const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(
    `${wedding.venueName}, ${wedding.venueAddress}`,
  )}`;

  return (
    <div className={`journey-root state-${gateState}`}>
      {/* =================================================================
          FIXED LIVING 2D SEDONA × TLAQUEPAQUE SCROLL-SCRUBBED PANORAMA
         ================================================================= */}
      <div className="journey-world" aria-hidden="true">
        {/* LAYER 1: SEDONA SKY + GLOWING RED ROCK CANYONS (ALWAYS BEHIND TLAQUEPAQUE) */}
        <svg
          className="jw-layer jw-sedona"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          style={{ transform: `scale(${sedonaScale.toFixed(3)})` }}
        >
          {/* Golden Hour Base Sky */}
          <rect width="900" height="900" fill="#F7ECDF" />
          <rect y="200" width="900" height="700" fill="#F0D6BE" opacity="0.78" />
          <rect y="430" width="900" height="470" fill="#E5B796" opacity="0.46" />

          {/* Sunset Warmth Overlay (cross-fades in Patio & Paseo chapters) */}
          <g style={{ opacity: sunsetOpacity }}>
            <rect width="900" height="900" fill="#E9B893" opacity="0.6" />
            <rect y="300" width="900" height="600" fill="#D9835C" opacity="0.45" />
          </g>

          {/* Twilight Desert Night Sky (cross-fades in Lantern RSVP Courtyard) */}
          <g style={{ opacity: twilightOpacity }}>
            <rect width="900" height="900" fill="#2A2033" opacity="0.92" />
            <rect y="360" width="900" height="540" fill="#5D3338" opacity="0.62" />
            {/* Twinkling stars over Sedona red rocks */}
            <g fill="#FCE7BE" opacity="0.85">
              <circle cx="290" cy="180" r="2.2" />
              <circle cx="348" cy="142" r="1.6" />
              <circle cx="412" cy="196" r="2.4" />
              <circle cx="486" cy="152" r="1.8" />
              <circle cx="552" cy="184" r="2.2" />
              <circle cx="612" cy="136" r="1.6" />
              <circle cx="322" cy="248" r="1.4" />
              <circle cx="578" cy="244" r="1.5" />
              <circle cx="450" cy="122" r="2.6" />
            </g>
          </g>

          {/* Glowing Sedona Sun (descends gently into the canyon as evening falls) */}
          <g
            style={{
              transform: `translateY(${(scrollP * 115).toFixed(1)}px)`,
              opacity: clamp(1 - twilightOpacity * 0.72, 0.22, 1),
            }}
          >
            <circle className="anim-sun-glow" cx="450" cy="355" r="118" fill="#E69B71" opacity="0.34" />
            <circle cx="450" cy="355" r="68" fill="#D5734F" opacity="0.64" />
          </g>

          {/* Minimalist cloud wisps */}
          <g
            className="anim-cloud-slow"
            stroke="#C59B4E"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity={0.72 - twilightOpacity * 0.3}
          >
            <path d="M308 276 C326 276, 334 264, 352 264 C368 264, 376 276, 394 276" />
            <path d="M510 292 C528 292, 536 280, 554 280 C570 280, 578 292, 596 292" />
          </g>

          {/* Distant Sedona Canyon Rim */}
          <path
            d="M0 540 L120 436 L225 442 L310 385 L370 392 L430 432 L515 428 L590 374 L675 380 L785 436 L900 412 L900 900 L0 900 Z"
            fill={twilightOpacity > 0.55 ? '#6B383B' : '#D99C7C'}
            opacity="0.68"
          />

          {/* Iconic Cathedral Rock & Bell Rock towering behind Tlaquepaque */}
          <path
            d="M235 615 L312 492 L338 418 L364 404 L382 426 L402 374 L434 372 L452 418 L474 446 L496 388 L526 382 L548 416 L576 378 L606 384 L630 448 L675 505 L730 615 Z"
            fill={twilightOpacity > 0.55 ? '#53282D' : '#B6553C'}
          />
          <path
            d="M402 374 L434 372 L452 418 L434 615 L364 615 L382 426 Z"
            fill="#3B1A1E"
            opacity={0.32 + twilightOpacity * 0.22}
          />
          <path
            d="M526 382 L548 416 L576 378 L606 384 L630 448 L675 505 L730 615 L524 615 Z"
            fill="#3B1A1E"
            opacity={0.24 + twilightOpacity * 0.22}
          />

          {/* Canyon Ridge & Oak Creek Valley Green */}
          <path
            d="M0 598 Q240 564 450 594 Q680 624 900 582 L900 900 L0 900 Z"
            fill={twilightOpacity > 0.55 ? '#3C1E23' : '#8E3D29'}
          />
          <path
            d="M0 640 Q240 614 450 644 Q680 672 900 630 L900 900 L0 900 Z"
            fill={twilightOpacity > 0.55 ? '#263329' : '#526652'}
          />
        </svg>

        {/* LAYER 2A: TLAQUEPAQUE ENTRANCE ARCHWAY & CAMPANARIO BELL TOWER (Act 1 + Chapter 1) */}
        <svg
          className="jw-layer jw-arch"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          style={{
            transform: `scale(${archScale.toFixed(3)})`,
            opacity: archOpacity,
          }}
        >
          {/* Cobblestone Entrance Path */}
          <path d="M292 900 L358 660 H542 L608 900 Z" fill="#C9A88A" />
          <path d="M332 900 L382 660 H518 L568 900 Z" fill="#D8BC9F" opacity="0.72" />
          <line x1="354" y1="712" x2="546" y2="712" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />
          <line x1="336" y1="772" x2="564" y2="772" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />
          <line x1="314" y1="836" x2="586" y2="836" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />

          {/* Left Adobe Building Wing & Campanario Bell Tower */}
          <path d="M0 900 V336 H330 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M-12 340 L165 274 L336 340 Z" fill="#B6553C" />
          <path d="M-12 340 H336" stroke="#8C3824" strokeWidth="2.4" />
          <path d="M250 308 V212 H324 V308 Z" fill="#F2E4D2" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M240 214 L287 176 L334 214 Z" fill="#B6553C" />
          <path d="M268 286 V246 C268 232, 306 232, 306 246 V286 Z" fill="#F9EFE3" stroke="#A44A34" strokeWidth="1.4" />
          <path d="M280 260 Q287 248 294 260 L297 270 H277 Z" fill="#C59B4E" />
          <circle cx="287" cy="272" r="2.2" fill="#8C6226" />
          <path d="M262 518 V446 C262 424, 314 424, 314 446 V518 Z" fill="#7D5844" opacity="0.22" stroke="#9B412B" strokeWidth="1.4" />
          <line x1="288" y1="430" x2="288" y2="518" stroke="#5A3E31" strokeWidth="1.2" opacity="0.72" />
          <line x1="262" y1="478" x2="314" y2="478" stroke="#5A3E31" strokeWidth="1.2" opacity="0.72" />
          <path d="M276 520 H300 L296 534 H280 Z" fill="#B6553C" />
          <circle cx="288" cy="516" r="8" fill="#5D745B" />

          {/* Right Adobe Building Wing & Wrought-Iron Balcony */}
          <path d="M570 900 V336 H900 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M564 340 L735 274 L912 340 Z" fill="#B6553C" />
          <path d="M564 340 H912" stroke="#8C3824" strokeWidth="2.4" />
          <path d="M586 518 V446 C586 424, 638 424, 638 446 V518 Z" fill="#7D5844" opacity="0.22" stroke="#9B412B" strokeWidth="1.4" />
          <rect x="578" y="508" width="68" height="22" stroke="#5A3E31" strokeWidth="1.4" fill="none" />
          <line x1="592" y1="508" x2="592" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="606" y1="508" x2="606" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="620" y1="508" x2="620" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="634" y1="508" x2="634" y2="530" stroke="#5A3E31" strokeWidth="1.2" />

          {/* Central Grand Stone Archway */}
          <path d="M332 900 V466 C332 332, 568 332, 568 466 V900 H592 V326 H308 V900 Z" fill="#F4E8D9" />
          <rect x="304" y="318" width="292" height="10" rx="2" fill="#B6553C" />
          <path d="M334 900 V468 C334 338, 566 338, 566 468 V900" stroke="#A44A34" strokeWidth="2.8" fill="none" />
          <path d="M346 900 V472 C346 352, 554 352, 554 472 V900" stroke="#C59B4E" strokeWidth="1.2" opacity="0.72" fill="none" />

          {/* Hanging Silk Lanterns */}
          <g className="anim-lantern-a">
            <line x1="392" y1="378" x2="392" y2="404" stroke="#8B241B" strokeWidth="1.3" />
            <ellipse cx="392" cy="417" rx="12" ry="11" fill="#C94836" />
            <rect x="387" y="428" width="10" height="3" fill="#C59B4E" />
            <line x1="392" y1="431" x2="392" y2="440" stroke="#C59B4E" strokeWidth="1.2" />
          </g>
          <g className="anim-lantern-b">
            <line x1="508" y1="378" x2="508" y2="404" stroke="#8B241B" strokeWidth="1.3" />
            <ellipse cx="508" cy="417" rx="12" ry="11" fill="#C94836" />
            <rect x="503" y="428" width="10" height="3" fill="#C59B4E" />
            <line x1="508" y1="431" x2="508" y2="440" stroke="#C59B4E" strokeWidth="1.2" />
          </g>
        </svg>

        {/* LAYER 2B: PATIO DEL NORTE — CARVED STONE FOUNTAIN & ADOBE COLONNADE (Chapters 2 & 3) */}
        <svg
          className="jw-layer jw-patio"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          style={{
            transform: `scale(${patioScale.toFixed(3)})`,
            opacity: patioOpacity,
          }}
        >
          {/* Wide sunlit cobblestone courtyard floor */}
          <path d="M0 640 H900 V900 H0 Z" fill="#D5B99B" />
          <path d="M180 900 L310 640 H590 L720 900 Z" fill="#DFC6AA" opacity="0.72" />
          <ellipse cx="450" cy="726" rx="175" ry="38" fill="#C6A484" opacity="0.55" />

          {/* Left & Right Arched Adobe Courtyard Colonnades */}
          <path d="M0 650 V420 H292 V650 Z" fill="#EEDFD0" stroke="#A44A34" strokeWidth="1.4" />
          <path d="M-10 422 L146 376 L302 422 Z" fill="#B6553C" />
          <path d="M150 650 V518 C150 478, 224 478, 224 518 V650 Z" fill="#8C5944" opacity="0.22" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M236 650 V528 C236 498, 282 498, 282 528 V650 Z" fill="#8C5944" opacity="0.18" stroke="#A44A34" strokeWidth="1.4" />

          <path d="M608 650 V420 H900 V650 Z" fill="#EEDFD0" stroke="#A44A34" strokeWidth="1.4" />
          <path d="M598 422 L754 376 L910 422 Z" fill="#B6553C" />
          <path d="M676 650 V518 C676 478, 750 478, 750 518 V650 Z" fill="#8C5944" opacity="0.22" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M618 650 V528 C618 498, 664 498, 664 528 V650 Z" fill="#8C5944" opacity="0.18" stroke="#A44A34" strokeWidth="1.4" />

          {/* Low Stucco Courtyard Wall framing Cathedral Rock behind */}
          <rect x="292" y="592" width="316" height="58" fill="#F2E4D4" stroke="#A44A34" strokeWidth="1.3" />
          <rect x="288" y="586" width="324" height="8" rx="2" fill="#B6553C" />

          {/* Terracotta Potted Agaves & Bougainvillea along the Patio Wall */}
          <path d="M312 586 H338 L334 606 H316 Z" fill="#B6553C" />
          <path d="M325 586 L312 560 M325 586 L325 554 M325 586 L338 560" stroke="#526652" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M562 586 H588 L584 606 H566 Z" fill="#B6553C" />
          <path d="M575 586 L562 560 M575 586 L575 554 M575 586 L588 560" stroke="#526652" strokeWidth="3.5" strokeLinecap="round" />

          {/* Iconic Tlaquepaque Carved 3-Tier Stone Fountain in Center of Patio del Norte */}
          <g>
            {/* Outer Octagonal/Rounded Basin */}
            <ellipse cx="450" cy="712" rx="116" ry="26" fill="#E6D5C0" stroke="#A44A34" strokeWidth="1.6" />
            <ellipse cx="450" cy="706" rx="102" ry="19" fill="#9BC0BD" opacity="0.72" />
            {/* Animated water ripple */}
            <ellipse className="anim-ripple" cx="450" cy="706" rx="68" ry="11" stroke="#FFFDF9" strokeWidth="1.2" opacity="0.75" />
            {/* Lower Stone Pedestal & Basin */}
            <path d="M432 706 V666 H468 V706 Z" fill="#DEC9B0" stroke="#A44A34" strokeWidth="1.3" />
            <path d="M388 666 Q450 684 512 666 L502 654 H398 Z" fill="#EADBC8" stroke="#A44A34" strokeWidth="1.4" />
            {/* Upper Finial & Water Arcs */}
            <path d="M440 654 V624 H460 V654 Z" fill="#DEC9B0" stroke="#A44A34" strokeWidth="1.2" />
            <path d="M424 624 Q450 636 476 624 L468 616 H432 Z" fill="#F2E5D4" stroke="#A44A34" strokeWidth="1.3" />
            <circle cx="450" cy="609" r="7" fill="#E6D5C0" stroke="#A44A34" strokeWidth="1.2" />
            {/* Graceful 2D water arcs cascading down */}
            <path d="M450 602 Q428 598 418 654" stroke="#EAF6F5" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.85" />
            <path d="M450 602 Q472 598 482 654" stroke="#EAF6F5" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.85" />
            <path d="M406 664 Q392 678 386 704" stroke="#EAF6F5" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
            <path d="M494 664 Q508 678 514 704" stroke="#EAF6F5" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
          </g>

          {/* Overhead Courtyard Bistro String Lights */}
          <path d="M220 432 Q450 492 680 432" stroke="#6E4A36" strokeWidth="1.3" opacity="0.6" />
          {[280, 336, 392, 450, 508, 564, 620].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy={446 + Math.sin(((i + 1) / 8) * Math.PI) * 28}
              r="4.5"
              fill="#FFE4A3"
              opacity="0.92"
            />
          ))}
        </svg>

        {/* LAYER 2C: LANTERN-LIT TWILIGHT COURTYARD & SPARKLER ARCH (Chapter 4 — RSVP Pavilion) */}
        <svg
          className="jw-layer jw-lanterns"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          style={{
            transform: `scale(${lanternScale.toFixed(3)})`,
            opacity: lanternOpacity,
          }}
        >
          {/* Twilight Adobe Courtyard Walls */}
          <path d="M0 900 V430 H276 V900 Z" fill="#462F34" stroke="#85453C" strokeWidth="1.4" />
          <path d="M624 900 V430 H900 V900 Z" fill="#462F34" stroke="#85453C" strokeWidth="1.4" />
          <path d="M276 900 V540 C276 385, 624 385, 624 540 V900 H660 V418 H240 V900 Z" fill="#51353A" />
          <path d="M282 900 V542 C282 394, 618 394, 618 542 V900" stroke="#C59B4E" strokeWidth="1.8" opacity="0.65" />

          {/* Festive Glowing Garland of Vietnamese & Taiwanese Red/Gold Silk Lanterns */}
          <path d="M235 426 Q450 510 665 426" stroke="#C59B4E" strokeWidth="1.4" opacity="0.65" />
          {[
            { x: 310, y: 454, cls: 'anim-lantern-a', c: '#D84E3A' },
            { x: 378, y: 472, cls: 'anim-lantern-b', c: '#E5A84B' },
            { x: 450, y: 480, cls: 'anim-lantern-a', c: '#C93A2B' },
            { x: 522, y: 472, cls: 'anim-lantern-b', c: '#E5A84B' },
            { x: 590, y: 454, cls: 'anim-lantern-a', c: '#D84E3A' },
          ].map((l) => (
            <g key={l.x} className={l.cls}>
              <circle cx={l.x} cy={l.y + 18} r="26" fill={l.c} opacity="0.22" />
              <line x1={l.x} y1={l.y - 6} x2={l.x} y2={l.y + 6} stroke="#C59B4E" strokeWidth="1.3" />
              <ellipse cx={l.x} cy={l.y + 18} rx="13" ry="12" fill={l.c} />
              <rect x={l.x - 5} y={l.y + 30} width="10" height="3" fill="#F2C879" />
              <line x1={l.x} y1={l.y + 33} x2={l.x} y2={l.y + 42} stroke="#F2C879" strokeWidth="1.3" />
            </g>
          ))}

          {/* Golden Sparkler Starbursts framing the Twilight Send-Off */}
          {[
            { x: 320, y: 615 },
            { x: 580, y: 615 },
            { x: 295, y: 710 },
            { x: 605, y: 710 },
          ].map((s, idx) => (
            <g key={idx} className={idx % 2 === 0 ? 'anim-sun-glow' : 'anim-lantern-b'} opacity="0.85">
              <circle cx={s.x} cy={s.y} r="14" fill="#FFE09A" opacity="0.22" />
              <path
                d={`M${s.x} ${s.y - 10} L${s.x + 2} ${s.y - 2} L${s.x + 10} ${s.y} L${s.x + 2} ${s.y + 2} L${s.x} ${s.y + 10} L${s.x - 2} ${s.y + 2} L${s.x - 10} ${s.y} L${s.x - 2} ${s.y - 2} Z`}
                fill="#FFE4A3"
              />
            </g>
          ))}
        </svg>

        {/* LAYER 3A & 3B: LUSH FOREGROUND SYCAMORE GREENERY & TRAILING VINES (PARTS OPEN!) */}
        <svg
          className="jw-layer jw-greenery-left"
          viewBox="0 0 460 900"
          preserveAspectRatio="xMinYMid slice"
          fill="none"
          style={{
            transform: `translateX(${(-greeneryShift).toFixed(1)}%) scale(${isEntering || isUnlocked ? 1.14 : 1})`,
            opacity: greeneryOpacity,
          }}
        >
          <path
            d="M-20 0 H315 C255 92, 208 175, 146 250 C92 315, 68 395, 56 490 C44 590, 96 675, 142 772 C168 825, 192 865, 212 900 H-20 Z"
            fill="#425641"
            opacity="0.93"
          />
          <path
            d="M-20 115 C75 152, 134 218, 178 298 C114 338, 68 412, 76 508 C84 598, 134 678, 178 748 L-20 822 Z"
            fill="#5C735A"
            opacity="0.9"
          />
          <g fill="#738C70" opacity="0.86">
            <ellipse cx="186" cy="142" rx="36" ry="16" transform="rotate(-24 186 142)" />
            <ellipse cx="226" cy="192" rx="34" ry="15" transform="rotate(14 226 192)" />
            <ellipse cx="134" cy="268" rx="36" ry="16" transform="rotate(-18 134 268)" />
            <ellipse cx="98" cy="392" rx="34" ry="15" transform="rotate(22 98 392)" />
            <ellipse cx="122" cy="638" rx="38" ry="16" transform="rotate(-14 122 638)" />
            <ellipse cx="164" cy="740" rx="36" ry="16" transform="rotate(18 164 740)" />
          </g>
          <circle cx="208" cy="174" r="8" fill="#E19168" />
          <circle cx="154" cy="250" r="7" fill="#C94836" opacity="0.9" />
          <circle cx="114" cy="616" r="8" fill="#E19168" />
          <circle cx="158" cy="712" r="7" fill="#C94836" opacity="0.9" />
          <path d="M232 36 Q216 118 236 212 Q248 274 226 340" stroke="#364735" strokeWidth="2" />
        </svg>

        <svg
          className="jw-layer jw-greenery-right"
          viewBox="0 0 460 900"
          preserveAspectRatio="xMaxYMid slice"
          fill="none"
          style={{
            transform: `translateX(${greeneryShift.toFixed(1)}%) scale(${isEntering || isUnlocked ? 1.14 : 1})`,
            opacity: greeneryOpacity,
          }}
        >
          <path
            d="M480 0 H145 C205 92, 252 175, 314 250 C368 315, 392 395, 404 490 C416 590, 364 675, 318 772 C292 825, 268 865, 248 900 H480 Z"
            fill="#425641"
            opacity="0.93"
          />
          <path
            d="M480 115 C385 152, 326 218, 282 298 C346 338, 392 412, 384 508 C376 598, 326 678, 282 748 L480 822 Z"
            fill="#5C735A"
            opacity="0.9"
          />
          <g fill="#738C70" opacity="0.86">
            <ellipse cx="274" cy="142" rx="36" ry="16" transform="rotate(24 274 142)" />
            <ellipse cx="234" cy="192" rx="34" ry="15" transform="rotate(-14 234 192)" />
            <ellipse cx="326" cy="268" rx="36" ry="16" transform="rotate(18 326 268)" />
            <ellipse cx="362" cy="392" rx="34" ry="15" transform="rotate(-22 362 392)" />
            <ellipse cx="338" cy="638" rx="38" ry="16" transform="rotate(14 338 638)" />
            <ellipse cx="296" cy="740" rx="36" ry="16" transform="rotate(-18 296 740)" />
          </g>
          <circle cx="252" cy="174" r="8" fill="#E19168" />
          <circle cx="306" cy="250" r="7" fill="#C94836" opacity="0.9" />
          <circle cx="346" cy="616" r="8" fill="#E19168" />
          <circle cx="302" cy="712" r="7" fill="#C94836" opacity="0.9" />
          <path d="M228 36 Q244 118 224 212 Q212 274 234 340" stroke="#364735" strokeWidth="2" />
        </svg>

        {/* Soft contrast veil while sealed so envelope & invite code form pop crisply */}
        <div
          className="jw-veil"
          style={{
            opacity: gateState === 'locked' ? 0.85 : gateState === 'opening' ? 0.42 : 0.14,
          }}
        />
      </div>

      {/* =================================================================
          ACT 0 / FRONT DOOR: SEALED ENVELOPE + INVITE CODE UNLOCK
         ================================================================= */}
      {gateState !== 'unlocked' && (
        <section
          className={`journey-gate-overlay phase-${gateState}`}
          aria-label="Open Wedding Invitation"
        >
          <div className="gate-top-bar">
            <div className="lang-switch gate-lang" role="group" aria-label="Language switcher">
              {['en', 'vi', 'zh'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`lang-btn ${lang === code ? 'active' : ''}`}
                  onClick={() => setLang(code)}
                >
                  {code === 'en' ? 'EN' : code === 'vi' ? 'VI' : '繁中'}
                </button>
              ))}
            </div>

            {session ? (
              <button type="button" className="gate-ghost-pill" onClick={onGoHub}>
                {session.fullName.split(' ')[0]}’s Hub →
              </button>
            ) : (
              <button type="button" className="gate-ghost-pill" onClick={() => onOpenAuth('signin')}>
                Already RSVP’d? Sign In
              </button>
            )}
          </div>

          {/* Emerging welcome title right inside the archway during Act 2 walkthrough */}
          <div className="wt-welcome-banner">
            <p className="wt-welcome-kicker">
              {unlockedHousehold
                ? `WELCOME, ${unlockedHousehold.householdName.toUpperCase()}`
                : 'WELCOME TO TLAQUEPAQUE · SEDONA'}
            </p>
            <h2 className="wt-welcome-names">
              {wedding.partnerOne} &amp; {wedding.partnerTwo}
            </h2>
            <p className="wt-welcome-date">{wedding.weddingDateLabel}</p>
          </div>

          <div className="envelope-stage gate-envelope-stage">
            <div className="envelope-caption">
              <p className="envelope-kicker">TRÂN TRỌNG KÍNH MỜI · 誠摯邀請</p>
              <h1 className="envelope-heading">
                {wedding.partnerOne} <span>&amp;</span> {wedding.partnerTwo}
              </h1>
              <p className="gate-subline">Tlaquepaque Arts &amp; Shopping Village · Sedona, AZ</p>
            </div>

            <button
              id="open-envelope-btn"
              type="button"
              className="envelope-button"
              onClick={(e) => handleUnlockWithCode(e)}
              aria-label="Tap the Double Happiness wax seal to open your wedding invitation"
            >
              <div className="envelope-3d">
                <div className="envelope-back">
                  <svg className="envelope-liner-svg" viewBox="0 0 340 220" fill="none" aria-hidden="true">
                    <rect width="340" height="220" fill="#F6ECE0" />
                    <g stroke="#B6553C" strokeWidth="1" opacity="0.34">
                      <path d="M170 26 C178 38, 178 50, 170 60 C162 50, 162 38, 170 26 Z" />
                      <path d="M170 60 C156 54, 148 42, 150 32 C160 36, 166 46, 170 60 Z" />
                      <path d="M170 60 C184 54, 192 42, 190 32 C180 36, 174 46, 170 60 Z" />
                      <circle cx="85" cy="50" r="5" />
                      <circle cx="94" cy="56" r="5" />
                      <circle cx="76" cy="56" r="5" />
                      <circle cx="255" cy="50" r="5" />
                      <circle cx="264" cy="56" r="5" />
                      <circle cx="246" cy="56" r="5" />
                    </g>
                  </svg>
                </div>

                {/* Personalized Embossed Invitation Card that glides UP out of the pocket! */}
                <div className="envelope-card-insert">
                  <div className="insert-border">
                    <p className="insert-kicker">
                      {unlockedHousehold ? `FOR ${unlockedHousehold.householdName.toUpperCase()}` : 'TLAQUEPAQUE · SEDONA'}
                    </p>
                    <div className="insert-names">
                      {wedding.partnerOne} &amp; {wedding.partnerTwo}
                    </div>
                    <p className="insert-date">{wedding.weddingDateLabel}</p>
                  </div>
                </div>

                <div className="envelope-pocket-left" />
                <div className="envelope-pocket-right" />
                <div className="envelope-pocket-bottom" />
                <div className="envelope-flap" />

                <div className="wax-seal">
                  <span className="wax-seal-inner">囍</span>
                </div>
              </div>
            </button>

            {/* Invite Code Unlock Panel right beneath the envelope */}
            <div className="gate-unlock-card">
              <form className="gate-code-form" onSubmit={handleUnlockWithCode}>
                <input
                  ref={codeInputRef}
                  id="gate-invite-code-input"
                  type="text"
                  className="gate-code-input"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    if (codeError) setCodeError('');
                  }}
                  placeholder="Enter invite code (e.g. JADE26)"
                  autoComplete="off"
                  spellCheck="false"
                />
                <button
                  id="gate-unlock-submit"
                  type="submit"
                  className="btn btn-primary btn-shimmer gate-unlock-btn"
                  disabled={unlocking}
                >
                  {unlocking ? 'Checking…' : 'Open 囍'}
                </button>
              </form>

              {codeError && <p className="gate-code-error">{codeError}</p>}

              <div className="gate-sample-row">
                <span className="gate-sample-label">Quick test codes:</span>
                <button
                  type="button"
                  className="gate-chip"
                  onClick={() => handleUnlockWithCode(null, 'JADE26')}
                >
                  JADE26 · 3:30 PM Chapel
                </button>
                <button
                  type="button"
                  className="gate-chip"
                  onClick={() => handleUnlockWithCode(null, 'SUNSET26')}
                >
                  SUNSET26 · 4:15 PM Guest
                </button>
              </div>

              <div className="gate-alt-row">
                <button
                  id="gate-open-guest-btn"
                  type="button"
                  className="gate-text-link"
                  onClick={handleOpenWithoutCode}
                >
                  Don’t have a code? Open general invitation →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          FLOATING MINIMALIST TOP WALK BAR (APPEARS ONCE INSIDE TLAQUEPAQUE)
         ================================================================= */}
      {isUnlocked && (
        <header className="journey-nav" aria-label="Tlaquepaque walkthrough navigation">
          <div className="journey-nav-inner">
            <button
              type="button"
              className="jn-brand"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <DoubleHappinessSeal size={24} />
              <span>{wedding.monogram}</span>
            </button>

            <nav className="jn-stops" aria-label="Walkthrough chapters">
              {[
                { id: 'walk-gate', key: 'gate', label: 'Archway' },
                { id: 'walk-patio', key: 'patio', label: 'Details' },
                { id: 'walk-paseo', key: 'paseo', label: 'Schedule' },
                { id: 'rsvp', key: 'rsvp', label: 'RSVP' },
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={`jn-stop ${activeStop === s.key ? 'active' : ''}`}
                  onClick={() => jumpToSection(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </nav>

            <div className="jn-right">
              {session ? (
                <button type="button" className="btn btn-sage btn-sm" onClick={onGoHub}>
                  My Hub
                </button>
              ) : (
                <button
                  type="button"
                  className="jn-signin-btn"
                  onClick={() => onOpenAuth('signin')}
                >
                  Sign In
                </button>
              )}
              <div className="lang-switch jn-lang" role="group" aria-label="Language switcher">
                {['en', 'vi', 'zh'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`lang-btn ${lang === code ? 'active' : ''}`}
                    onClick={() => setLang(code)}
                  >
                    {code === 'en' ? 'EN' : code === 'vi' ? 'VI' : '繁中'}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="jn-progress-track" aria-hidden="true">
            <div className="jn-progress-fill" style={{ width: `${Math.round(scrollP * 100)}%` }} />
          </div>
        </header>
      )}

      {/* =================================================================
          SCROLLABLE TLAQUEPAQUE WALKTHROUGH CHAPTERS (4 ARCHITECTURAL STOPS)
         ================================================================= */}
      {isUnlocked && (
        <main className="journey-content">
          {/* CHAPTER 1: INSIDE THE STONE ARCHWAY */}
          <section id="walk-gate" className="journey-chapter chapter-archway">
            <div className="container">
              <div className="scenic-card archway-welcome-card anim-fade-up">
                <div className="archway-badge-row">
                  {unlockedHousehold ? (
                    <span className={`pill ${isChapelInvitee ? 'pill-accent' : 'pill-sage'}`}>
                      {isChapelInvitee
                        ? `✦ ${unlockedHousehold.householdName} · 3:30 PM Chapel & Reception`
                        : `✦ ${unlockedHousehold.householdName} · 4:15 PM Celebration`}
                    </span>
                  ) : (
                    <span className="pill pill-sage">✦ Tlaquepaque Arts &amp; Shopping Village · Sedona</span>
                  )}
                  <button
                    type="button"
                    className="replay-entrance-btn"
                    onClick={handleReplayEnvelope}
                  >
                    {unlockedHousehold ? 'Switch Code / Replay 囍' : '✦ Replay Envelope'}
                  </button>
                </div>

                <p className="kicker" style={{ marginTop: 14 }}>
                  {copy.ceremonialKicker}
                </p>

                <h1 className="journey-hero-names">
                  {wedding.partnerOne}
                  <span className="hero-ampersand">&amp;</span>
                  {wedding.partnerTwo}
                </h1>

                <p className="journey-hero-sub">
                  {copy.heroSubtitle}
                </p>

                <div className="journey-meta-pills">
                  <span>📅 {wedding.weddingDateLabel}</span>
                  <span>🏛️ {wedding.venueName}</span>
                  <span>💌 RSVP by {wedding.rsvpDeadline}</span>
                </div>

                <LiveCountdown />

                <div className="journey-hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-shimmer"
                    onClick={() => jumpToSection('rsvp')}
                  >
                    {unlockedHousehold ? `RSVP for ${unlockedHousehold.householdName} ↓` : `${copy.ctaRsvp} ↓`}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => jumpToSection('walk-patio')}
                  >
                    Explore the Venue ↓
                  </button>
                </div>

                <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
                  <CalendarQuickAdd
                    wedding={wedding}
                    events={visibleEvents}
                    showWeddingDay
                    showRsvpReminder
                    compact
                    onNotify={onNotify}
                  />
                </div>
              </div>

              <div className="scroll-cue" onClick={() => jumpToSection('walk-patio')}>
                <span>Scroll to stroll through Tlaquepaque</span>
                <span className="scroll-cue-arrow">↓</span>
              </div>
            </div>
          </section>

          {/* CHAPTER 2: PATIO DEL NORTE — BASIC PLANNING INFO & STORY */}
          <section id="walk-patio" className="journey-chapter chapter-patio">
            <div className="container">
              <div className="scenic-window-spacer" aria-hidden="true">
                <span className="scenic-location-tag">PATIO DEL NORTE · SYCAMORE FOUNTAIN</span>
              </div>

              <RevealBlock>
                <div className="scenic-card patio-story-card">
                  <p className="kicker">Our Celebration in Sedona</p>
                  <h2 className="journey-section-title">
                    Already Legally Married — Now Come Celebrate With Us
                  </h2>
                  <p className="journey-body">
                    Beneath the sycamore trees, carved stone arches, and glowing red rocks of{' '}
                    <strong>Tlaquepaque Arts &amp; Shopping Village</strong>, we’re bringing together our
                    Vietnamese, Taiwanese, and U.S. family and friends for an unforgettable evening of love,
                    good food, open bar, and dancing under the lanterns.
                  </p>
                </div>
              </RevealBlock>

              <div className="journey-basics-grid">
                <RevealBlock delay={70}>
                  <article className="scenic-card mini-info-card">
                    <span className="mini-icon">🏛️</span>
                    <p className="kicker">Where</p>
                    <h3>{wedding.venueName}</h3>
                    <p>{wedding.venueAddress}</p>
                    <p className="mini-note">
                      Cobblestone plazas, ivy-draped adobe walls, and Sedona red rocks right behind the courtyard.
                    </p>
                    <div className="mini-links">
                      <a href={googleMapsUrl} target="_blank" rel="noreferrer" className="code-chip">
                        Google Maps ↗
                      </a>
                      <a href={appleMapsUrl} target="_blank" rel="noreferrer" className="code-chip">
                        Apple Maps ↗
                      </a>
                    </div>
                  </article>
                </RevealBlock>

                <RevealBlock delay={140}>
                  <article className="scenic-card mini-info-card">
                    <span className="mini-icon">✈️</span>
                    <p className="kicker">Getting to Sedona</p>
                    <h3>Phoenix (PHX) or Flagstaff (FLG)</h3>
                    <p>
                      ~2 hours scenic drive north from Phoenix Sky Harbor (<code>PHX</code>), or 45 minutes
                      south from Flagstaff Pulliam (<code>FLG</code>) through Oak Creek Canyon.
                    </p>
                    <p className="mini-note">
                      1-click prefilled airlines, rental cars &amp; hotels near Tlaquepaque unlock right after you RSVP.
                    </p>
                  </article>
                </RevealBlock>

                <RevealBlock delay={210}>
                  <article className="scenic-card mini-info-card">
                    <span className="mini-icon">✨</span>
                    <p className="kicker">Attire &amp; Footwear</p>
                    <h3>Desert Formal or Traditional</h3>
                    <p>
                      Cocktail / formal desert tones, or traditional <strong>Áo Dài</strong> /{' '}
                      <strong>Qipao</strong> warmly welcomed.
                    </p>
                    <p className="mini-note">
                      Tip: Tlaquepaque has historic cobblestone walkways — block heels, wedges, or dress flats are best!
                    </p>
                  </article>
                </RevealBlock>

                <RevealBlock delay={280}>
                  <article className="scenic-card mini-info-card">
                    <span className="mini-icon">🎁</span>
                    <p className="kicker">Unlocks After RSVP</p>
                    <h3>Your Personal Sedona Hub</h3>
                    <p>
                      Once you RSVP below, you immediately unlock your Meal &amp; Allergies Survey, Liquor &amp;
                      Boba Bar Choices, Travel Planner, Sedona Guide, and Couple Trivia &amp; Bingo!
                    </p>
                  </article>
                </RevealBlock>
              </div>
            </div>
          </section>

          {/* CHAPTER 3: THE COBBLESTONE PASEO — PERSONALIZED WEDDING DAY SCHEDULE */}
          <section id="walk-paseo" className="journey-chapter chapter-paseo">
            <div className="container">
              <div className="scenic-window-spacer" aria-hidden="true">
                <span className="scenic-location-tag">THE COBBLESTONE PASEO · SUNSET TO LANTERNS</span>
              </div>

              <RevealBlock>
                <div className="scenic-card paseo-card">
                  <div className="paseo-header">
                    <div>
                      <p className="kicker">
                        {isChapelInvitee
                          ? 'Family & Wedding Party Schedule'
                          : 'Saturday, October 17, 2026'}
                      </p>
                      <h2 className="journey-section-title" style={{ marginBottom: 6 }}>
                        The Wedding Day Flow
                      </h2>
                      <p className="journey-body" style={{ marginBottom: 0 }}>
                        {isChapelInvitee
                          ? 'Your invitation includes the Private Chapel Gathering at 3:30 PM before Cocktail Hour.'
                          : 'Doors open at 4:15 PM for Cocktail Hour in Patio del Norte — tap any moment for details.'}
                      </p>
                    </div>
                    <span className={`pill ${isChapelInvitee ? 'pill-accent' : 'pill-sage'}`}>
                      {isChapelInvitee ? 'Arrive 3:30 PM (Chapel)' : 'Arrive 4:15 PM (Cocktail Hour)'}
                    </span>
                  </div>

                  <div className="timeline-stack" style={{ marginTop: 18 }}>
                    {visibleEvents.map((ev, idx) => {
                      const isOpen = openEventId === ev.id;
                      return (
                        <RevealBlock key={ev.id} delay={idx * 65}>
                          <div className={`timeline-item ${isOpen ? 'open' : ''}`}>
                            <button
                              type="button"
                              className="timeline-trigger"
                              onClick={() => setOpenEventId(isOpen ? null : ev.id)}
                              aria-expanded={isOpen}
                            >
                              <div className="timeline-left">
                                <EventIllustration eventId={ev.id} />
                                <div>
                                  <div className="timeline-title">
                                    {ev.title}
                                    {ev.id === 'chapel' && (
                                      <span
                                        className="pill pill-accent"
                                        style={{ marginLeft: 8, fontSize: '0.68rem', verticalAlign: 'middle' }}
                                      >
                                        Family &amp; Party
                                      </span>
                                    )}
                                  </div>
                                  <div className="timeline-spot">{ev.venueSpot}</div>
                                </div>
                              </div>
                              <div className="timeline-right">
                                <span className="pill">{ev.timeRange}</span>
                                <span className="timeline-chevron" aria-hidden="true">
                                  {isOpen ? '−' : '+'}
                                </span>
                              </div>
                            </button>
                            {isOpen && (
                              <div className="timeline-body">
                                <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginBottom: 8 }}>
                                  {ev.description}
                                </p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--terracotta-deep)', fontWeight: 500 }}>
                                  Attire: {ev.attire}
                                </p>
                              </div>
                            )}
                          </div>
                        </RevealBlock>
                      );
                    })}
                  </div>
                </div>
              </RevealBlock>
            </div>
          </section>

          {/* CHAPTER 4: LANTERN-LIT COURTYARD — RSVP & UNLOCK HUB */}
          <section id="walk-courtyard" className="journey-chapter chapter-courtyard">
            <div className="container">
              <div className="scenic-window-spacer twilight-spacer" aria-hidden="true">
                <span className="scenic-location-tag twilight-tag">
                  LANTERN COURTYARD · CONFIRM YOUR SEAT
                </span>
              </div>

              <RevealBlock>
                <div className="courtyard-rsvp-intro">
                  <p className="kicker" style={{ color: '#f6d4b5' }}>
                    {unlockedHousehold
                      ? `INVITATION UNLOCKED · ${unlockedHousehold.inviteCode}`
                      : 'JOIN US IN SEDONA'}
                  </p>
                  <h2 className="courtyard-rsvp-heading">
                    {unlockedHousehold
                      ? `Ready to Confirm, ${unlockedHousehold.householdName}?`
                      : 'RSVP & Unlock Your Sedona Wedding Hub'}
                  </h2>
                  <p className="courtyard-rsvp-sub">
                    Confirm attendance below to unlock your Food &amp; Allergies picks, Liquor &amp; Boba
                    options, 1-click Travel Planner, and Wedding Games.
                  </p>
                </div>
              </RevealBlock>
            </div>

            <QuickRsvp
              wedding={wedding}
              events={events}
              copy={copy}
              initialCode={unlockedHousehold ? '' : initialCode}
              preloadedHousehold={unlockedHousehold}
              onNotify={onNotify}
              onOpenSignIn={() => onOpenAuth('signin')}
              onAccountCreated={onAccountCreated}
            />

            <footer className="site-footer journey-footer">
              <div className="container">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <DoubleHappinessSeal size={30} />
                </div>
                <p>
                  {wedding.partnerOne} &amp; {wedding.partnerTwo} · {wedding.venueName} ·{' '}
                  {wedding.weddingDateLabel}
                </p>
                <p style={{ marginTop: 4, fontSize: '0.78rem', opacity: 0.85 }}>
                  Chúc Trăm Năm Hạnh Phúc · 百年好合
                </p>
                <div
                  style={{
                    marginTop: 14,
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    id="footer-replay-envelope-btn"
                    type="button"
                    className="footer-admin-link journey-footer-btn"
                    onClick={handleReplayEnvelope}
                  >
                    ✦ Replay Envelope &amp; Code Gate
                  </button>
                  <button
                    id="footer-host-studio-btn"
                    type="button"
                    className="footer-admin-link journey-footer-btn"
                    onClick={onOpenAdmin}
                  >
                    Host Studio (Couple Login)
                  </button>
                </div>
              </div>
            </footer>
          </section>
        </main>
      )}
    </div>
  );
}
