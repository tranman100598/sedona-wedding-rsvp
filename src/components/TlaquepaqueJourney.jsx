import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import '../storybook.css';
import { getHouseholdByCode, lookupHousehold } from '../lib/api.js';
import { playSealChime, startAmbientMelody } from '../lib/ambientAudio.js';
import {
  DoubleHappinessSeal,
  EventIllustration,
  LotusPlumDivider,
  ClayTileRoofCap,
  TalaveraTileCorner,
  TlaquepaqueInfoEmblem,
} from './Illustrations.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';
import { QuickRsvp } from './QuickRsvp.jsx';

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

/**
 * Integrated 2D Sedona × Tlaquepaque Illustrated Architectural Dioramas
 * Fused directly into the top of each guided scene so foreground & background are ONE unified artwork.
 */
function SceneDiorama({ sceneId }) {
  if (sceneId === 'archway') {
    // Scene 1: Golden Hour Sedona Cathedral Rock rising behind Tlaquepaque's Grand Archway, Campanario & Sycamore Greenery
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-arch" x1="0" y1="0" x2="0" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5E5D1" />
            <stop offset="58%" stopColor="#ECCBB0" />
            <stop offset="100%" stopColor="#E3AF8C" />
          </linearGradient>
        </defs>
        <rect width="900" height="320" fill="url(#sky-arch)" />
        {/* Warm Sedona sun */}
        <circle className="anim-sun-glow" cx="450" cy="138" r="76" fill="#E89E74" opacity="0.34" />
        <circle cx="450" cy="138" r="44" fill="#D5734E" opacity="0.62" />
        {/* Cloud wisps */}
        <g className="anim-cloud-slow" stroke="#C59B4E" strokeWidth="1.5" strokeLinecap="round" opacity="0.68">
          <path d="M235 84 C254 84, 262 72, 280 72 C296 72, 304 84, 322 84" />
          <path d="M582 92 C600 92, 608 80, 626 80 C642 80, 650 92, 668 92" />
        </g>
        {/* Distant canyon rim */}
        <path d="M0 245 L120 175 L220 182 L315 138 L405 162 L515 154 L610 128 L720 164 L900 144 V320 H0 Z" fill="#D69473" opacity="0.6" />
        {/* Iconic Sedona Cathedral Rock & Bell Rock framed right behind Tlaquepaque */}
        <path d="M210 278 L292 188 L322 138 L352 128 L374 148 L398 104 L434 102 L456 144 L484 166 L510 116 L544 112 L570 146 L604 114 L636 122 L666 178 L730 278 Z" fill="#B25139" />
        <path d="M398 104 L434 102 L456 144 L434 278 L354 278 L374 148 Z" fill="#853220" opacity="0.42" />
        <path d="M544 112 L570 146 L604 114 L636 122 L666 178 L730 278 L536 278 Z" fill="#853220" opacity="0.3" />
        {/* Oak Creek valley green */}
        <path d="M0 264 Q240 240 450 262 Q680 282 900 254 V320 H0 Z" fill="#546953" />

        {/* Tlaquepaque Left Adobe Wing & Campanario Bell Tower */}
        <path d="M0 320 V178 H306 V320 Z" fill="#EFE0CC" stroke="#9E452F" strokeWidth="1.5" />
        <path d="M-12 182 L152 138 L314 182 Z" fill="#B6553C" />
        <path d="M218 164 V92 H286 V164 Z" fill="#F5E8D7" stroke="#9E452F" strokeWidth="1.4" />
        <path d="M208 94 L252 64 L296 94 Z" fill="#B6553C" />
        <path d="M236 148 V118 C236 106, 268 106, 268 118 V148 Z" fill="#FBF2E6" stroke="#9E452F" strokeWidth="1.3" />
        <path d="M245 129 Q252 119 259 129 L261 137 H243 Z" fill="#C59B4E" />

        {/* Tlaquepaque Right Adobe Wing & Wrought-Iron Balcony */}
        <path d="M594 320 V178 H900 V320 Z" fill="#EFE0CC" stroke="#9E452F" strokeWidth="1.5" />
        <path d="M586 182 L748 138 L912 182 Z" fill="#B6553C" />
        <path d="M622 278 V224 C622 204, 672 204, 672 224 V278 Z" fill="#7D523E" opacity="0.2" stroke="#9E452F" strokeWidth="1.3" />
        <rect x="614" y="268" width="66" height="18" stroke="#5A3E31" strokeWidth="1.3" fill="none" />
        <line x1="630" y1="268" x2="630" y2="286" stroke="#5A3E31" strokeWidth="1.1" />
        <line x1="647" y1="268" x2="647" y2="286" stroke="#5A3E31" strokeWidth="1.1" />
        <line x1="664" y1="268" x2="664" y2="286" stroke="#5A3E31" strokeWidth="1.1" />

        {/* Central Grand Archway opening directly into the card below */}
        <path d="M306 320 V236 C306 142, 594 142, 594 236 V320 H614 V168 H286 V320 Z" fill="#F6EBDC" />
        <rect x="282" y="160" width="336" height="9" rx="2" fill="#B6553C" />
        <path d="M308 320 V238 C308 148, 592 148, 592 238 V320" stroke="#9E452F" strokeWidth="2.4" fill="none" />
        <path d="M320 320 V242 C320 162, 580 162, 580 242 V320" stroke="#C59B4E" strokeWidth="1.1" opacity="0.72" fill="none" />

        {/* Hanging Red/Gold Silk Lanterns */}
        <g className="anim-lantern-a">
          <line x1="382" y1="184" x2="382" y2="206" stroke="#8B241B" strokeWidth="1.2" />
          <ellipse cx="382" cy="217" rx="11" ry="10" fill="#C94836" />
          <rect x="377" y="227" width="10" height="3" fill="#C59B4E" />
        </g>
        <g className="anim-lantern-b">
          <line x1="518" y1="184" x2="518" y2="206" stroke="#8B241B" strokeWidth="1.2" />
          <ellipse cx="518" cy="217" rx="11" ry="10" fill="#C94836" />
          <rect x="513" y="227" width="10" height="3" fill="#C59B4E" />
        </g>

        {/* Draped Tlaquepaque Sycamore Greenery framing corners */}
        <path d="M0 0 H210 C158 58, 118 112, 62 154 C30 178, 12 220, 0 264 Z" fill="#465C45" opacity="0.92" />
        <path d="M900 0 H690 C742 58, 782 112, 838 154 C870 178, 888 220, 900 264 Z" fill="#465C45" opacity="0.92" />
        <circle cx="130" cy="72" r="7" fill="#E19168" />
        <circle cx="770" cy="72" r="7" fill="#E19168" />

        {/* Seamless Adobe Floor Fade into Scene Content */}
        <path d="M0 304 Q450 284 900 304 V320 H0 Z" fill="#F8EEE0" />
      </svg>
    );
  }

  if (sceneId === 'patio') {
    // Scene 2: Patio del Norte — Tiered Carved Stone Fountain, Adobe Colonnade & Sedona Red Mesas
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 290" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-patio" x1="0" y1="0" x2="0" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2D7BD" />
            <stop offset="62%" stopColor="#E7BA96" />
            <stop offset="100%" stopColor="#DCA078" />
          </linearGradient>
        </defs>
        <rect width="900" height="290" fill="url(#sky-patio)" />
        <circle cx="450" cy="112" r="56" fill="#D87852" opacity="0.48" />
        {/* Sedona red rock mesas behind Patio del Norte */}
        <path d="M0 218 L145 144 L238 152 L328 96 L402 122 L478 88 L564 118 L662 94 L770 148 L900 132 V290 H0 Z" fill="#B2513A" />
        <path d="M478 88 L564 118 L540 218 L430 218 Z" fill="#82311F" opacity="0.36" />
        <path d="M0 212 Q450 192 900 212 V290 H0 Z" fill="#526652" />

        {/* Left & Right Arched Adobe Colonnades */}
        <path d="M0 290 V138 H266 V290 Z" fill="#F1E2CE" stroke="#9E452F" strokeWidth="1.4" />
        <path d="M-10 140 L132 108 L274 140 Z" fill="#B6553C" />
        <path d="M126 290 V206 C126 176, 186 176, 186 206 V290 Z" fill="#8C5944" opacity="0.2" stroke="#9E452F" strokeWidth="1.4" />
        <path d="M200 290 V214 C200 188, 248 188, 248 214 V290 Z" fill="#8C5944" opacity="0.16" stroke="#9E452F" strokeWidth="1.3" />

        <path d="M634 290 V138 H900 V290 Z" fill="#F1E2CE" stroke="#9E452F" strokeWidth="1.4" />
        <path d="M626 140 L768 108 L910 140 Z" fill="#B6553C" />
        <path d="M714 290 V206 C714 176, 774 176, 774 206 V290 Z" fill="#8C5944" opacity="0.2" stroke="#9E452F" strokeWidth="1.4" />
        <path d="M652 290 V214 C652 188, 700 188, 700 214 V290 Z" fill="#8C5944" opacity="0.16" stroke="#9E452F" strokeWidth="1.3" />

        {/* Courtyard wall & cobblestone plaza */}
        <rect x="266" y="218" width="368" height="36" fill="#F4E7D7" stroke="#9E452F" strokeWidth="1.3" />
        <rect x="262" y="212" width="376" height="7" rx="2" fill="#B6553C" />
        <path d="M0 250 H900 V290 H0 Z" fill="#F5E8D6" />

        {/* Iconic 3-Tier Carved Stone Courtyard Fountain */}
        <g>
          <ellipse cx="450" cy="264" rx="108" ry="20" fill="#E6D5C0" stroke="#9E452F" strokeWidth="1.5" />
          <ellipse cx="450" cy="259" rx="94" ry="14" fill="#9BC0BD" opacity="0.75" />
          <ellipse className="anim-ripple" cx="450" cy="259" rx="60" ry="8" stroke="#FFFDF9" strokeWidth="1.2" />
          <path d="M435 259 V228 H465 V259 Z" fill="#DEC9B0" stroke="#9E452F" strokeWidth="1.2" />
          <path d="M398 228 Q450 242 502 228 L494 218 H406 Z" fill="#EADBC8" stroke="#9E452F" strokeWidth="1.3" />
          <path d="M442 218 V194 H458 V218 Z" fill="#DEC9B0" stroke="#9E452F" strokeWidth="1.1" />
          <path d="M428 194 Q450 204 472 194 L465 186 H435 Z" fill="#F2E5D4" stroke="#9E452F" strokeWidth="1.2" />
          <circle cx="450" cy="180" r="6" fill="#E6D5C0" stroke="#9E452F" strokeWidth="1.1" />
          <path d="M450 174 Q432 172 422 218" stroke="#EAF6F5" strokeWidth="1.6" strokeDasharray="4 4" />
          <path d="M450 174 Q468 172 478 218" stroke="#EAF6F5" strokeWidth="1.6" strokeDasharray="4 4" />
        </g>

        {/* Potted Agaves & Overhead Bistro Lights */}
        <path d="M294 212 H318 L314 230 H298 Z" fill="#B6553C" />
        <path d="M306 212 L294 188 M306 212 L306 184 M306 212 L318 188" stroke="#526652" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M582 212 H606 L602 230 H586 Z" fill="#B6553C" />
        <path d="M594 212 L582 188 M594 212 L594 184 M594 212 L606 188" stroke="#526652" strokeWidth="3.2" strokeLinecap="round" />

        <path d="M210 144 Q450 190 690 144" stroke="#6E4A36" strokeWidth="1.2" opacity="0.6" />
        {[275, 333, 391, 450, 509, 567, 625].map((cx, i) => (
          <circle key={cx} cx={cx} cy={155 + Math.sin(((i + 1) / 8) * Math.PI) * 20} r="4" fill="#FFE6A8" />
        ))}
        {/* Sycamore boughs */}
        <path d="M0 0 H155 C106 46, 68 88, 0 132 Z" fill="#465C45" opacity="0.9" />
        <path d="M900 0 H745 C794 46, 832 88, 900 132 Z" fill="#465C45" opacity="0.9" />
      </svg>
    );
  }

  if (sceneId === 'paseo') {
    // Scene 3: El Paseo Sunset — Burnt-Terracotta Sedona Dusk, Glowing Bistro String Lights & Adobe Roofs
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 265" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-paseo" x1="0" y1="0" x2="0" y2="265" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C97E6B" />
            <stop offset="52%" stopColor="#DF9D7A" />
            <stop offset="100%" stopColor="#F0C69E" />
          </linearGradient>
        </defs>
        <rect width="900" height="265" fill="url(#sky-paseo)" />
        {/* Low setting Sedona sunset orb */}
        <circle cx="450" cy="170" r="82" fill="#F8C794" opacity="0.34" />
        <circle cx="450" cy="176" r="46" fill="#E8875B" opacity="0.66" />
        {/* Silhouetted Sedona mesas */}
        <path d="M0 226 L130 156 L242 162 L336 106 L392 126 L444 96 L508 134 L582 94 L668 128 L778 164 L900 148 V265 H0 Z" fill="#8C3929" />
        <path d="M0 220 Q450 198 900 220 V265 H0 Z" fill="#3D4F3E" />

        {/* El Paseo Adobe Gallery Facades & Clay-Tile Roofs */}
        <path d="M0 265 V158 H250 V265 Z" fill="#E7D4BC" stroke="#8C3824" strokeWidth="1.4" />
        <path d="M-10 160 L124 128 L258 160 Z" fill="#9E422C" />
        <path d="M650 265 V158 H900 V265 Z" fill="#E7D4BC" stroke="#8C3824" strokeWidth="1.4" />
        <path d="M642 160 L776 128 L910 160 Z" fill="#9E422C" />

        {/* Glowing Sunset Lantern & Bistro Garland across El Paseo */}
        <path d="M190 154 Q450 212 710 154" stroke="#5A3327" strokeWidth="1.4" />
        {[260, 324, 388, 450, 512, 576, 640].map((cx, i) => (
          <g key={cx} className={i % 2 === 0 ? 'anim-lantern-a' : 'anim-lantern-b'}>
            <circle cx={cx} cy={176 + Math.sin(((i + 1) / 8) * Math.PI) * 20} r="13" fill="#FFE09C" opacity="0.24" />
            <circle cx={cx} cy={176 + Math.sin(((i + 1) / 8) * Math.PI) * 20} r="5.5" fill="#FFF0C2" />
          </g>
        ))}

        <path d="M0 248 Q450 232 900 248 V265 H0 Z" fill="#F8EEE0" />
      </svg>
    );
  }

  // Scene 4: Plaza de las Linternas — Starry Sedona Twilight, Glowing Red/Gold Silk Lanterns & Sparklers
  return (
    <svg className="scene-diorama-svg" viewBox="0 0 900 265" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sky-twilight" x1="0" y1="0" x2="0" y2="265" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#23192D" />
          <stop offset="65%" stopColor="#462835" />
          <stop offset="100%" stopColor="#6D393B" />
        </linearGradient>
      </defs>
      <rect width="900" height="265" fill="url(#sky-twilight)" />
      {/* Twinkling Sedona desert stars */}
      <g fill="#FCE7BE" opacity="0.88">
        <circle cx="190" cy="48" r="1.8" />
        <circle cx="285" cy="74" r="2.2" />
        <circle cx="364" cy="40" r="1.5" />
        <circle cx="450" cy="54" r="2.4" />
        <circle cx="536" cy="36" r="1.6" />
        <circle cx="622" cy="70" r="2.1" />
        <circle cx="715" cy="46" r="1.7" />
      </g>
      {/* Night Silhouette of Cathedral Rock */}
      <path d="M0 228 L150 162 L270 168 L352 114 L424 134 L492 104 L574 138 L674 114 L782 164 L900 148 V265 H0 Z" fill="#3B2028" />
      {/* Twilight Adobe Arches */}
      <path d="M0 265 V152 H242 V265 Z" fill="#462B32" stroke="#8C4E42" strokeWidth="1.3" />
      <path d="M658 265 V152 H900 V265 Z" fill="#462B32" stroke="#8C4E42" strokeWidth="1.3" />
      {/* Draped Red & Gold Vietnamese/Taiwanese Silk Lanterns */}
      <path d="M210 148 Q450 206 690 148" stroke="#D9A868" strokeWidth="1.4" opacity="0.72" />
      {[
        { x: 294, y: 162, c: '#D84E3A', cls: 'anim-lantern-a' },
        { x: 372, y: 176, c: '#E5A84B', cls: 'anim-lantern-b' },
        { x: 450, y: 182, c: '#C93A2B', cls: 'anim-lantern-a' },
        { x: 528, y: 176, c: '#E5A84B', cls: 'anim-lantern-b' },
        { x: 606, y: 162, c: '#D84E3A', cls: 'anim-lantern-a' },
      ].map((l) => (
        <g key={l.x} className={l.cls}>
          <circle cx={l.x} cy={l.y + 18} r="24" fill={l.c} opacity="0.25" />
          <line x1={l.x} y1={l.y - 4} x2={l.x} y2={l.y + 6} stroke="#E4B679" strokeWidth="1.2" />
          <ellipse cx={l.x} cy={l.y + 18} rx="12" ry="11" fill={l.c} />
          <rect x={l.x - 5} y={l.y + 29} width="10" height="3" fill="#F4C77E" />
          <line x1={l.x} y1={l.y + 32} x2={l.x} y2={l.y + 40} stroke="#F4C77E" strokeWidth="1.2" />
        </g>
      ))}
      {/* Golden Sparkler Starbursts */}
      {[
        { x: 245, y: 214 },
        { x: 655, y: 214 },
      ].map((s, idx) => (
        <g key={idx} opacity="0.9">
          <circle cx={s.x} cy={s.y} r="14" fill="#FFE09A" opacity="0.22" />
          <path
            d={`M${s.x} ${s.y - 9} L${s.x + 2} ${s.y - 2} L${s.x + 9} ${s.y} L${s.x + 2} ${s.y + 2} L${s.x} ${s.y + 9} L${s.x - 2} ${s.y + 2} L${s.x - 9} ${s.y} L${s.x - 2} ${s.y - 2} Z`}
            fill="#FFE4A3"
          />
        </g>
      ))}
      <path d="M0 248 Q450 232 900 248 V265 H0 Z" fill="#2A1B27" />
    </svg>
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
              <DoubleHappinessSeal size={24} />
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
        {/* Integrated 2D Sedona Red Rocks + Tlaquepaque Gate + Parting Sycamore Foliage */}
        <div className="gate-scene-art" aria-hidden="true">
          <svg className="gate-art-layer gate-art-sedona" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" fill="none">
            <rect width="900" height="900" fill="#F6EBDD" />
            <rect y="200" width="900" height="700" fill="#EED4BC" opacity="0.78" />
            <circle cx="450" cy="355" r="112" fill="#E69B71" opacity="0.34" />
            <circle cx="450" cy="355" r="64" fill="#D5734F" opacity="0.62" />
            <path d="M0 540 L120 436 L225 442 L310 385 L370 392 L430 432 L515 428 L590 374 L675 380 L785 436 L900 412 L900 900 L0 900 Z" fill="#D69473" opacity="0.65" />
            <path d="M235 615 L312 492 L338 418 L364 404 L382 426 L402 374 L434 372 L452 418 L474 446 L496 388 L526 382 L548 416 L576 378 L606 384 L630 448 L675 505 L730 615 Z" fill="#B25139" />
            <path d="M402 374 L434 372 L452 418 L434 615 L364 615 L382 426 Z" fill="#82301F" opacity="0.42" />
            <path d="M0 618 Q450 584 900 614 V900 H0 Z" fill="#526652" />
          </svg>

          <svg className="gate-art-layer gate-art-arch" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M292 900 L358 660 H542 L608 900 Z" fill="#C9A88A" />
            <path d="M0 900 V336 H330 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
            <path d="M-12 340 L165 274 L336 340 Z" fill="#B6553C" />
            <path d="M250 308 V212 H324 V308 Z" fill="#F2E4D2" stroke="#A44A34" strokeWidth="1.5" />
            <path d="M240 214 L287 176 L334 214 Z" fill="#B6553C" />
            <path d="M268 286 V246 C268 232, 306 232, 306 246 V286 Z" fill="#F9EFE3" stroke="#A44A34" strokeWidth="1.4" />
            <path d="M280 260 Q287 248 294 260 L297 270 H277 Z" fill="#C59B4E" />
            <path d="M570 900 V336 H900 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
            <path d="M564 340 L735 274 L912 340 Z" fill="#B6553C" />
            <path d="M332 900 V466 C332 332, 568 332, 568 466 V900 H592 V326 H308 V900 Z" fill="#F4E8D9" />
            <rect x="304" y="318" width="292" height="10" rx="2" fill="#B6553C" />
            <path d="M334 900 V468 C334 338, 566 338, 566 468 V900" stroke="#A44A34" strokeWidth="2.8" fill="none" />
            <g className="anim-lantern-a">
              <line x1="392" y1="378" x2="392" y2="404" stroke="#8B241B" strokeWidth="1.3" />
              <ellipse cx="392" cy="417" rx="12" ry="11" fill="#C94836" />
              <rect x="387" y="428" width="10" height="3" fill="#C59B4E" />
            </g>
            <g className="anim-lantern-b">
              <line x1="508" y1="378" x2="508" y2="404" stroke="#8B241B" strokeWidth="1.3" />
              <ellipse cx="508" cy="417" rx="12" ry="11" fill="#C94836" />
              <rect x="503" y="428" width="10" height="3" fill="#C59B4E" />
            </g>
          </svg>

          <svg className="gate-art-layer gate-art-green-l" viewBox="0 0 460 900" preserveAspectRatio="xMinYMid slice" fill="none">
            <path d="M-20 0 H315 C255 92, 208 175, 146 250 C92 315, 68 395, 56 490 C44 590, 96 675, 142 772 L212 900 H-20 Z" fill="#425641" opacity="0.93" />
            <path d="M-20 115 C75 152, 134 218, 178 298 C114 338, 68 412, 76 508 L178 748 L-20 822 Z" fill="#5C735A" opacity="0.88" />
            <circle cx="208" cy="174" r="8" fill="#E19168" />
            <circle cx="154" cy="250" r="7" fill="#C94836" />
          </svg>

          <svg className="gate-art-layer gate-art-green-r" viewBox="0 0 460 900" preserveAspectRatio="xMaxYMid slice" fill="none">
            <path d="M480 0 H145 C205 92, 252 175, 314 250 C368 315, 392 395, 404 490 C416 590, 364 675, 318 772 L248 900 H480 Z" fill="#425641" opacity="0.93" />
            <path d="M480 115 C385 152, 326 218, 282 298 C346 338, 392 412, 384 508 L282 748 L480 822 Z" fill="#5C735A" opacity="0.88" />
            <circle cx="252" cy="174" r="8" fill="#E19168" />
            <circle cx="306" cy="250" r="7" fill="#C94836" />
          </svg>
          <div className="gate-art-veil" />
        </div>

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
                  <span className="wax-seal-inner">囍</span>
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
                    {unlockedHousehold ? 'Switch Code 囍' : '✦ Replay Envelope'}
                  </button>
                </div>

                <p className="kicker" style={{ marginTop: 12 }}>
                  {copy.ceremonialKicker}
                </p>

                <h1 className="journey-hero-names">
                  {wedding.partnerOne}
                  <span className="hero-ampersand">&amp;</span>
                  {wedding.partnerTwo}
                </h1>

                <LotusPlumDivider className="journey-divider" />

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
                <LotusPlumDivider className="journey-divider" />
                <p className="journey-body">
                  Beneath the sycamore trees, carved adobe arches, and glowing red rocks of{' '}
                  <strong>Tlaquepaque Arts &amp; Shopping Village</strong>, we’re gathering our
                  Vietnamese, Taiwanese, and U.S. family and friends for an unforgettable evening.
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
                  Enter Lantern Courtyard to RSVP ↓
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 4: PLAZA DE LAS LINTERNAS — TWILIGHT DIORAMA + RSVP PAVILION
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
                    ? `PLAZA DE LAS LINTERNAS · ${unlockedHousehold.inviteCode}`
                    : 'PLAZA DE LAS LINTERNAS · TWILIGHT COURTYARD'}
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
