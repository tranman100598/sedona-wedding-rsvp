import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import '../storybook.css';
import { getHouseholdByCode, lookupHousehold } from '../lib/api.js';
import { playSealChime, startAmbientMelody } from '../lib/ambientAudio.js';
import {
  MonogramCrest,
  EventIllustration,
  SycamoreDivider,
  ClayTileRoofCap,
  TalaveraTileCorner,
  TlaquepaqueInfoEmblem,
} from './Illustrations.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';
import { QuickRsvp } from './QuickRsvp.jsx';
import { GateTlaquepaqueArt, SceneDiorama } from './TlaquepaqueScenes.jsx';

const TARGET_WEDDING_MS = new Date('2026-10-17T16:15:00-07:00').getTime();

const SCENES = [
  { id: 'gate', label: 'Envelope' },
  { id: 'archway', label: 'Welcome' },
  { id: 'patio', label: 'Details' },
  { id: 'paseo', label: 'Schedule' },
  { id: 'rsvp', label: 'RSVP' },
];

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
      <span className="jcd-sep">✦</span>
      <div className="jcd-unit">
        <strong>{hours}</strong>
        <span>Hrs</span>
      </div>
      <span className="jcd-sep">✦</span>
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
  session,
  onOpenAuth,
  onGoHub,
  onAccountCreated,
  onNotify,
  onMusicStarted,
  onOpenAdmin,
}) {
  // Active scene index: 0=Envelope Gate, 1=Archway Welcome, 2=Patio Details, 3=El Paseo Schedule, 4=Twilight RSVP
  const [sceneIdx, setSceneIdx] = useState(0);
  const [gateAnim, setGateAnim] = useState('sealed'); // 'sealed' | 'opening' | 'entering'
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [codeInput, setCodeInput] = useState(initialCode || '');
  const [unlocking, setUnlocking] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [unlockedHousehold, setUnlockedHousehold] = useState(null);
  const [openEventId, setOpenEventId] = useState(null);

  const codeInputRef = useRef(null);
  const timersRef = useRef([]);
  const sceneScrollRefs = useRef({});
  const lockUntilRef = useRef(0);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    if (initialCode) setCodeInput(initialCode);
  }, [initialCode]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  // Lock outer document scroll so our directed fixed-rate scene deck owns navigation cleanly
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Guided Fixed-Rate Scene Navigation with cooldown lock
  const goToScene = useCallback((nextIdx) => {
    const target = Math.max(0, Math.min(SCENES.length - 1, nextIdx));
    const now = Date.now();
    if (now < lockUntilRef.current) return;

    lockUntilRef.current = now + 780;
    setIsTransitioning(true);
    setSceneIdx((prev) => {
      if (target === 0 && prev !== 0) {
        setGateAnim('sealed');
      }
      return target;
    });

    // Reset incoming scene's internal scroll cleanly to top
    const incomingEl = sceneScrollRefs.current[target];
    if (incomingEl) {
      incomingEl.scrollTop = 0;
    }

    const t = setTimeout(() => {
      setIsTransitioning(false);
    }, 780);
    timersRef.current.push(t);
  }, []);

  // Wheel + Touch Swipe + Keyboard Directed Scene Switching (only advances at inner scroll boundary!)
  useEffect(() => {
    const canStepFromBoundary = (direction) => {
      // Scene 0 (sealed envelope) requires unlocking via code/wax seal to proceed
      if (sceneIdx === 0) return false;
      const scroller = sceneScrollRefs.current[sceneIdx];
      if (!scroller) return true;
      const tolerance = 8;
      if (direction > 0) {
        return scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - tolerance;
      }
      return scroller.scrollTop <= tolerance;
    };

    const handleWheel = (e) => {
      if (sceneIdx === 0) return;
      if (Date.now() < lockUntilRef.current) {
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) < 22) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      if (dir > 0 && sceneIdx < SCENES.length - 1 && canStepFromBoundary(1)) {
        e.preventDefault();
        goToScene(sceneIdx + 1);
      } else if (dir < 0 && sceneIdx > 1 && canStepFromBoundary(-1)) {
        e.preventDefault();
        goToScene(sceneIdx - 1);
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (sceneIdx === 0 || touchStartYRef.current === null) return;
      if (Date.now() < lockUntilRef.current) {
        touchStartYRef.current = null;
        return;
      }
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - endY; // positive = swipe up (next)
      touchStartYRef.current = null;
      if (Math.abs(dy) < 52) return;

      if (dy > 0 && sceneIdx < SCENES.length - 1 && canStepFromBoundary(1)) {
        goToScene(sceneIdx + 1);
      } else if (dy < 0 && sceneIdx > 1 && canStepFromBoundary(-1)) {
        goToScene(sceneIdx - 1);
      }
    };

    const handleKeyDown = (e) => {
      if (sceneIdx === 0) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (sceneIdx < SCENES.length - 1 && canStepFromBoundary(1)) {
          e.preventDefault();
          goToScene(sceneIdx + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (sceneIdx > 1 && canStepFromBoundary(-1)) {
          e.preventDefault();
          goToScene(sceneIdx - 1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sceneIdx, goToScene]);

  const visibleEvents = useMemo(() => {
    if (unlockedHousehold?.invitedEvents?.length) {
      return events.filter((ev) => unlockedHousehold.invitedEvents.includes(ev.id));
    }
    return events.filter((ev) => ev.defaultInvited !== false);
  }, [events, unlockedHousehold]);

  const isChapelInvitee = Boolean(unlockedHousehold?.invitedEvents?.includes('chapel'));

  function launchEnvelopeEntry(householdObj) {
    setUnlockedHousehold(householdObj || null);
    setCodeError('');

    playSealChime();
    if (startAmbientMelody()) {
      onMusicStarted?.();
    }

    setGateAnim('opening');

    const t1 = setTimeout(() => {
      setGateAnim('entering');
    }, 900);

    const t2 = setTimeout(() => {
      lockUntilRef.current = 0;
      goToScene(1);
    }, 2050);

    timersRef.current.push(t1, t2);
  }

  async function handleUnlockWithCode(e, overrideCode) {
    if (e) e.preventDefault();
    if (gateAnim !== 'sealed' || unlocking) return;

    const raw = (overrideCode ?? codeInput).trim();
    if (!raw) {
      setCodeError('Enter your invite code below, try a quick test code, or open without a code.');
      codeInputRef.current?.focus();
      return;
    }

    setCodeError('');
    setUnlocking(true);
    try {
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
      launchEnvelopeEntry(found);
    } catch (err) {
      setCodeError(err.message || 'Could not verify code. Try again.');
    } finally {
      setUnlocking(false);
    }
  }

  function handleOpenWithoutCode() {
    if (gateAnim !== 'sealed' || unlocking) return;
    launchEnvelopeEntry(null);
  }

  function handleReplayEnvelope() {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    lockUntilRef.current = 0;
    setGateAnim('sealed');
    setSceneIdx(0);
  }

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${wedding.venueName}, ${wedding.venueAddress}`,
  )}`;
  const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(
    `${wedding.venueName}, ${wedding.venueAddress}`,
  )}`;

  const sceneClass = (idx) => {
    if (idx === sceneIdx) return 'story-scene is-active';
    if (idx < sceneIdx) return 'story-scene is-above';
    return 'story-scene is-below';
  };

  return (
    <div className={`storybook-viewport ${isTransitioning ? 'is-moving' : ''}`}>
      {/* =================================================================
          FLOATING GUIDED STORYBOOK TOP BAR (SCENES 1–4)
         ================================================================= */}
      {sceneIdx > 0 && (
        <header className="journey-nav" aria-label="Tlaquepaque guided navigation">
          <div className="journey-nav-inner">
            <button
              type="button"
              className="jn-brand"
              onClick={handleReplayEnvelope}
              title="Back to sealed envelope"
            >
              <MonogramCrest size={26} monogram="T&M" />
              <span>{wedding.monogram}</span>
            </button>

            <nav className="jn-stops" aria-label="Storybook stops">
              {SCENES.slice(1).map((s, i) => {
                const targetIdx = i + 1;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`jn-stop ${sceneIdx === targetIdx ? 'active' : ''}`}
                    onClick={() => goToScene(targetIdx)}
                  >
                    {s.label}
                  </button>
                );
              })}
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
            <div
              className="jn-progress-fill directed-progress"
              style={{ transform: `scaleX(${sceneIdx / (SCENES.length - 1)})` }}
            />
          </div>
        </header>
      )}

      {/* =================================================================
          SCENE 0: THE SEALED GATE — ENVELOPE + INVITE CODE + PARTING GREENERY
         ================================================================= */}
      <section className={`${sceneClass(0)} scene-gate gate-anim-${gateAnim}`} aria-hidden={sceneIdx !== 0}>
        <GateTlaquepaqueArt />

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

        <div className="wt-welcome-banner">
          <p className="wt-welcome-kicker">
            {unlockedHousehold
              ? `WELCOME, ${unlockedHousehold.householdName.toUpperCase()}`
              : 'ENTERING TLAQUEPAQUE · SEDONA'}
          </p>
          <h2 className="wt-welcome-names">
            {wedding.partnerOne} &amp; {wedding.partnerTwo}
          </h2>
          <p className="wt-welcome-date">{wedding.weddingDateLabel}</p>
        </div>

        <div className="gate-scroll-center">
          <div className="envelope-stage">
            <div className="envelope-caption">
              <p className="envelope-kicker">YOU ARE INVITED TO SEDONA</p>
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
              aria-label="Tap the wax seal to open your wedding invitation"
            >
              <div className="envelope-3d">
                <div className="envelope-back">
                  <svg className="envelope-liner-svg" viewBox="0 0 340 220" fill="none" aria-hidden="true">
                    <rect width="340" height="220" fill="#F6ECE0" />
                    {/* Subtle Tlaquepaque 3-arch terracotta linework liner */}
                    <g stroke="#B6553C" strokeWidth="1" opacity="0.28">
                      <path d="M98 76 V52 C98 38, 134 38, 134 52 V76" />
                      <path d="M152 76 V48 C152 32, 188 32, 188 48 V76" />
                      <path d="M206 76 V52 C206 38, 242 38, 242 52 V76" />
                      <line x1="82" y1="76" x2="258" y2="76" />
                    </g>
                  </svg>
                </div>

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
                  <span className="wax-seal-inner monogram-seal-text">T&amp;M</span>
                </div>
              </div>
            </button>

            <div className="gate-unlock-card">
              <ClayTileRoofCap className="gate-roof-cap" />
              <div className="gate-unlock-inner">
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
                    {unlocking ? 'Checking…' : 'Open ✦'}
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
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 1: INSIDE THE ARCHWAY — UNIFIED DIORAMA + WELCOME CREST
         ================================================================= */}
      <section className={`${sceneClass(1)} scene-warm`} aria-hidden={sceneIdx !== 1}>
        <div
          className="scene-scroller"
          ref={(el) => {
            sceneScrollRefs.current[1] = el;
          }}
        >
          <div className="scene-diorama-header">
            <SceneDiorama sceneId="archway" />
          </div>

          <div className="scene-courtyard-canvas">
            <div className="container scene-body-container">
              <div className="integrated-arch-panel scene-stagger-1">
                <TalaveraTileCorner className="tc-tl" />
                <TalaveraTileCorner className="tc-tr" />
                <TalaveraTileCorner className="tc-bl" />
                <TalaveraTileCorner className="tc-br" />

                <div className="archway-badge-row">
                  {unlockedHousehold ? (
                    <span className={`pill ${isChapelInvitee ? 'pill-accent' : 'pill-sage'}`}>
                      {isChapelInvitee
                        ? `✦ ${unlockedHousehold.householdName} · 3:30 PM Chapel & Reception`
                        : `✦ ${unlockedHousehold.householdName} · 4:15 PM Celebration`}
                    </span>
                  ) : (
                    <span className="pill pill-sage">✦ Tlaquepaque · Sedona, Arizona</span>
                  )}
                  <button
                    type="button"
                    className="replay-entrance-btn"
                    onClick={handleReplayEnvelope}
                  >
                    {unlockedHousehold ? 'Switch Code ✦' : '✦ Replay Envelope'}
                  </button>
                </div>

                <p className="kicker" style={{ marginTop: 12 }}>
                  TOGETHER WITH THEIR FAMILIES · SEDONA, ARIZONA
                </p>

                <h1 className="journey-hero-names">
                  {wedding.partnerOne}
                  <span className="hero-ampersand">&amp;</span>
                  {wedding.partnerTwo}
                </h1>

                <SycamoreDivider className="journey-divider" />

                <p className="journey-hero-sub">{copy.heroSubtitle}</p>

                <div className="adobe-meta-bar">
                  <div className="adobe-meta-cell">
                    <span className="meta-label">Date</span>
                    <strong>{wedding.weddingDateLabel}</strong>
                  </div>
                  <div className="adobe-meta-cell">
                    <span className="meta-label">Venue</span>
                    <strong>{wedding.venueName}</strong>
                  </div>
                  <div className="adobe-meta-cell">
                    <span className="meta-label">RSVP By</span>
                    <strong>{wedding.rsvpDeadline}</strong>
                  </div>
                </div>

                <LiveCountdown />

                <div className="adobe-cal-wrap">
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

              <div className="guided-footer-bar scene-stagger-2">
                <button type="button" className="guide-back-btn" onClick={handleReplayEnvelope}>
                  ← Envelope
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-shimmer guide-next-btn"
                  onClick={() => goToScene(2)}
                >
                  Stroll into Patio del Norte ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 2: PATIO DEL NORTE — FOUNTAIN DIORAMA + ADOBE WALL NICHES
         ================================================================= */}
      <section className={`${sceneClass(2)} scene-warm`} aria-hidden={sceneIdx !== 2}>
        <div
          className="scene-scroller"
          ref={(el) => {
            sceneScrollRefs.current[2] = el;
          }}
        >
          <div className="scene-diorama-header">
            <SceneDiorama sceneId="patio" />
          </div>

          <div className="scene-courtyard-canvas">
            <div className="container scene-body-container">
              <div className="courtyard-story-header scene-stagger-1">
                <p className="kicker">Patio del Norte · Sycamore Fountain</p>
                <h2 className="journey-section-title">
                  Already Legally Married — Now Come Celebrate With Us
                </h2>
                <SycamoreDivider className="journey-divider" />
                <p className="journey-body">
                  Beneath the sycamore trees, ivy-covered arches, and glowing red rocks of{' '}
                  <strong>Tlaquepaque Arts &amp; Shopping Village</strong>, we’re gathering all of
                  our favorite people in Sedona for an unforgettable evening.
                </p>
              </div>

              <div className="alcove-grid scene-stagger-2">
                <article className="alcove-niche-card">
                  <div className="alcove-arch-top">
                    <TlaquepaqueInfoEmblem kind="venue" />
                  </div>
                  <div className="alcove-body">
                    <p className="kicker">The Venue</p>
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
                  </div>
                </article>

                <article className="alcove-niche-card">
                  <div className="alcove-arch-top">
                    <TlaquepaqueInfoEmblem kind="travel" />
                  </div>
                  <div className="alcove-body">
                    <p className="kicker">Getting to Sedona</p>
                    <h3>Phoenix (PHX) or Flagstaff (FLG)</h3>
                    <p>
                      ~2 hrs scenic drive north from Phoenix (<code>PHX</code>) or 45 mins south from
                      Flagstaff (<code>FLG</code>) through Oak Creek Canyon.
                    </p>
                    <p className="mini-note">
                      1-click prefilled airlines, rental cars &amp; hotels near Tlaquepaque unlock right after RSVP.
                    </p>
                  </div>
                </article>

                <article className="alcove-niche-card">
                  <div className="alcove-arch-top">
                    <TlaquepaqueInfoEmblem kind="attire" />
                  </div>
                  <div className="alcove-body">
                    <p className="kicker">Attire &amp; Cobblestones</p>
                    <h3>Desert Formal or Traditional</h3>
                    <p>
                      Cocktail / formal desert tones, or traditional <strong>Áo Dài</strong> /{' '}
                      <strong>Qipao</strong> warmly welcomed.
                    </p>
                    <p className="mini-note">
                      Cobblestone tip: block heels, wedges, or dress flats will keep you comfortable all night!
                    </p>
                  </div>
                </article>

                <article className="alcove-niche-card">
                  <div className="alcove-arch-top">
                    <TlaquepaqueInfoEmblem kind="hub" />
                  </div>
                  <div className="alcove-body">
                    <p className="kicker">Unlocks After RSVP</p>
                    <h3>Your Sedona Wedding Hub</h3>
                    <p>
                      Confirming RSVP unlocks your Food &amp; Allergies Survey, Liquor &amp; Boba Bar
                      Choices, Travel Concierge, Sedona Guide, and Couple Trivia &amp; Bingo!
                    </p>
                  </div>
                </article>
              </div>

              <div className="guided-footer-bar scene-stagger-3">
                <button type="button" className="guide-back-btn" onClick={() => goToScene(1)}>
                  ← Back to Welcome
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-shimmer guide-next-btn"
                  onClick={() => goToScene(3)}
                >
                  Continue to El Paseo Schedule ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 3: EL PASEO — SUNSET DIORAMA + PERSONALIZED SCHEDULE
         ================================================================= */}
      <section className={`${sceneClass(3)} scene-warm`} aria-hidden={sceneIdx !== 3}>
        <div
          className="scene-scroller"
          ref={(el) => {
            sceneScrollRefs.current[3] = el;
          }}
        >
          <div className="scene-diorama-header">
            <SceneDiorama sceneId="paseo" />
          </div>

          <div className="scene-courtyard-canvas">
            <div className="container scene-body-container">
              <div className="adobe-tiled-plaque scene-stagger-1">
                <ClayTileRoofCap />
                <div className="adobe-plaque-body paseo-plaque-body">
                  <TalaveraTileCorner className="tc-tl" />
                  <TalaveraTileCorner className="tc-tr" />
                  <TalaveraTileCorner className="tc-bl" />
                  <TalaveraTileCorner className="tc-br" />

                  <div className="paseo-header">
                    <div>
                      <p className="kicker">
                        {isChapelInvitee
                          ? 'El Paseo · Family & Wedding Party Schedule'
                          : 'El Paseo · Saturday, October 17, 2026'}
                      </p>
                      <h2 className="journey-section-title" style={{ marginBottom: 6 }}>
                        The Wedding Day Flow
                      </h2>
                      <p className="journey-body" style={{ margin: 0, textAlign: 'left' }}>
                        {isChapelInvitee
                          ? 'Your invite code includes the Private Chapel Gathering at 3:30 PM before Cocktail Hour.'
                          : 'Arrival starts at 4:15 PM for Cocktail Hour in Patio del Norte — tap any moment for details.'}
                      </p>
                    </div>
                    <span className={`pill ${isChapelInvitee ? 'pill-accent' : 'pill-sage'}`}>
                      {isChapelInvitee ? 'Arrive 3:30 PM (Chapel)' : 'Arrive 4:15 PM (Cocktail Hour)'}
                    </span>
                  </div>

                  <div className="timeline-stack" style={{ marginTop: 18 }}>
                    {visibleEvents.map((ev) => {
                      const isOpen = openEventId === ev.id;
                      return (
                        <div key={ev.id} className={`timeline-item adobe-timeline-row ${isOpen ? 'open' : ''}`}>
                          <button
                            type="button"
                            className="timeline-trigger"
                            onClick={() => setOpenEventId(isOpen ? null : ev.id)}
                            aria-expanded={isOpen}
                          >
                            <div className="timeline-left">
                              <EventIllustration type={ev.icon || ev.id} />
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
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="guided-footer-bar scene-stagger-2">
                <button type="button" className="guide-back-btn" onClick={() => goToScene(2)}>
                  ← Back to Patio Details
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-shimmer guide-next-btn"
                  onClick={() => goToScene(4)}
                >
                  Enter Twilight Courtyard to RSVP ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 4: PATIO DE LAS CAMPAÑAS — TWILIGHT COURTYARD & RSVP PAVILION
         ================================================================= */}
      <section className={`${sceneClass(4)} scene-twilight`} aria-hidden={sceneIdx !== 4}>
        <div
          className="scene-scroller"
          ref={(el) => {
            sceneScrollRefs.current[4] = el;
          }}
        >
          <div className="scene-diorama-header">
            <SceneDiorama sceneId="rsvp" />
          </div>

          <div className="scene-twilight-canvas">
            <div className="container scene-body-container">
              <div className="twilight-rsvp-heading-wrap scene-stagger-1">
                <p className="kicker" style={{ color: '#f6d4b5' }}>
                  {unlockedHousehold
                    ? `PATIO DE LAS CAMPAÑAS · ${unlockedHousehold.inviteCode}`
                    : 'PATIO DE LAS CAMPAÑAS · TWILIGHT COURTYARD'}
                </p>
                <h2 className="courtyard-rsvp-heading">
                  {unlockedHousehold
                    ? `Ready to Confirm, ${unlockedHousehold.householdName}?`
                    : 'RSVP & Unlock Your Sedona Hub'}
                </h2>
                <p className="courtyard-rsvp-sub">
                  Confirm attendance below to unlock your Meal &amp; Allergies Survey, Liquor &amp; Boba
                  options, 1-click Travel Planner, and Wedding Games.
                </p>
              </div>

              <div className="twilight-pavilion-wrap scene-stagger-2">
                <div className="pavilion-tile-crown">
                  <ClayTileRoofCap />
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
              </div>

              <div className="guided-footer-bar twilight-guide-bar scene-stagger-3">
                <button
                  type="button"
                  className="guide-back-btn dark"
                  onClick={() => goToScene(3)}
                >
                  ← Back to Schedule
                </button>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    id="footer-replay-envelope-btn"
                    type="button"
                    className="footer-admin-link journey-footer-btn"
                    onClick={handleReplayEnvelope}
                  >
                    ✦ Replay Envelope
                  </button>
                  <button
                    id="footer-host-studio-btn"
                    type="button"
                    className="footer-admin-link journey-footer-btn"
                    onClick={onOpenAdmin}
                  >
                    Host Studio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
