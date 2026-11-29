import React, { useState, useEffect, useRef } from 'react';
import { playSealChime, startAmbientMelody } from '../lib/ambientAudio.js';

/**
 * The Digital Yes–inspired 2-Act Ceremonial 2D Entrance:
 * Act 1: Tactile sealed terracotta/linen envelope with embossed vermilion 囍 wax seal
 *        floating in front of Tlaquepaque & Sedona red rocks.
 * Act 2: Tap seal -> 3D flap hinges open -> invitation card glides out -> multi-plane 2D walkthrough
 *        entering Tlaquepaque's adobe buildings, bell tower, archway & parting lush sycamore greenery
 *        with Sedona's glowing red rock canyons rising in the background!
 */
export function EnvelopeEntrance({ wedding, isReplay = false, onComplete, onMusicStarted }) {
  // 'sealed' | 'opening' | 'entering' | 'fading'
  const [phase, setPhase] = useState('sealed');
  const timersRef = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches && !isReplay) {
      onComplete();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, [isReplay, onComplete]);

  function handleOpenEnvelope() {
    if (phase !== 'sealed') return;
    playSealChime();
    if (startAmbientMelody()) {
      onMusicStarted?.();
    }
    setPhase('opening');

    // Act 2: Envelope glides away -> enter Tlaquepaque archway & part lush sycamore greenery
    const t1 = setTimeout(() => {
      setPhase('entering');
    }, 1050);

    // Begin gentle dissolve into the live invitation & Quick RSVP
    const t2 = setTimeout(() => {
      setPhase('fading');
    }, 2800);

    // Finish & unmount overlay cleanly
    const t3 = setTimeout(() => {
      onComplete();
    }, 3350);

    timersRef.current = [t1, t2, t3];
  }

  function handleSkip() {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    onComplete();
  }

  return (
    <div
      className={`entrance-overlay phase-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      <button
        id="skip-entrance-btn"
        type="button"
        className="entrance-skip-btn"
        onClick={handleSkip}
      >
        Skip intro →
      </button>

      {/* BACKGROUND WORLD: Sedona Red Rocks (Back) + Tlaquepaque Buildings (Mid) + Parting Greenery (Front) */}
      <div className="walkthrough-stage" aria-hidden="true">
        {/* Layer 1: Sedona Red Rock Canyon Sunset Sky & Cathedral Rock in the Background */}
        <svg
          className="wt-layer wt-sedona-bg"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Warm Sedona golden-hour sky */}
          <rect width="900" height="900" fill="#F7ECDF" />
          <rect y="200" width="900" height="700" fill="#F0D6BE" opacity="0.78" />
          <rect y="430" width="900" height="470" fill="#E5B796" opacity="0.46" />

          {/* Glowing Sedona sunset sun framed right behind the Tlaquepaque archway */}
          <circle className="anim-sun-glow" cx="450" cy="360" r="118" fill="#E69B71" opacity="0.34" />
          <circle cx="450" cy="360" r="68" fill="#D5734F" opacity="0.62" />

          {/* Minimalist cloud wisps */}
          <g className="anim-cloud-slow" stroke="#C59B4E" strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
            <path d="M312 284 C330 284, 338 272, 356 272 C372 272, 380 284, 398 284" />
            <path d="M510 296 C528 296, 536 284, 554 284 C570 284, 578 296, 596 296" />
          </g>

          {/* Distant red rock canyon rim */}
          <path
            d="M0 540 L120 436 L225 442 L310 385 L370 392 L430 432 L515 428 L590 374 L675 380 L785 436 L900 412 L900 900 L0 900 Z"
            fill="#D99C7C"
            opacity="0.66"
          />

          {/* Iconic Cathedral Rock & Bell Rock framed directly through the archway */}
          <path
            d="M235 615 L312 492 L338 418 L364 404 L382 426 L402 374 L434 372 L452 418 L474 446 L496 388 L526 382 L548 416 L576 378 L606 384 L630 448 L675 505 L730 615 Z"
            fill="#B6553C"
          />
          {/* Sculpted flat-print shadow planes */}
          <path
            d="M402 374 L434 372 L452 418 L434 615 L364 615 L382 426 Z"
            fill="#933A25"
            opacity="0.46"
          />
          <path
            d="M526 382 L548 416 L576 378 L606 384 L630 448 L675 505 L730 615 L524 615 Z"
            fill="#933A25"
            opacity="0.34"
          />

          {/* Sedona desert ridge & Oak Creek lush green valley below the red rocks */}
          <path
            d="M0 598 Q240 564 450 594 Q680 624 900 582 L900 900 L0 900 Z"
            fill="#8E3D29"
          />
          <path
            d="M0 640 Q240 614 450 644 Q680 672 900 630 L900 900 L0 900 Z"
            fill="#526652"
          />
        </svg>

        {/* Layer 2: Tlaquepaque Adobe Buildings, Campanario Bell Tower, Clay-Tile Roofs & Stone Archway */}
        <svg
          className="wt-layer wt-tlaquepaque-arch"
          viewBox="0 0 900 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Warm cobblestone plaza pathway leading right into the courtyard */}
          <path d="M292 900 L358 660 H542 L608 900 Z" fill="#C9A88A" />
          <path d="M332 900 L382 660 H518 L568 900 Z" fill="#D8BC9F" opacity="0.72" />
          <line x1="354" y1="712" x2="546" y2="712" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />
          <line x1="336" y1="772" x2="564" y2="772" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />
          <line x1="314" y1="836" x2="586" y2="836" stroke="#9A6D51" strokeWidth="1.1" opacity="0.38" />

          {/* Left Tlaquepaque Adobe Building Wing */}
          <path d="M0 900 V336 H330 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
          {/* Sloped terracotta clay-tile roof left */}
          <path d="M-12 340 L165 274 L336 340 Z" fill="#B6553C" />
          <path d="M-12 340 H336" stroke="#8C3824" strokeWidth="2.4" />

          {/* Iconic Campanario Bell Tower positioned inside mobile & desktop safe zone */}
          <path d="M250 308 V212 H324 V308 Z" fill="#F2E4D2" stroke="#A44A34" strokeWidth="1.5" />
          <path d="M240 214 L287 176 L334 214 Z" fill="#B6553C" />
          <path
            d="M268 286 V246 C268 232, 306 232, 306 246 V286 Z"
            fill="#F9EFE3"
            stroke="#A44A34"
            strokeWidth="1.4"
          />
          {/* Golden mission bell */}
          <path d="M280 260 Q287 248 294 260 L297 270 H277 Z" fill="#C59B4E" />
          <circle cx="287" cy="272" r="2.2" fill="#8C6226" />

          {/* Left arched adobe window with wrought-iron grille */}
          <path
            d="M262 518 V446 C262 424, 314 424, 314 446 V518 Z"
            fill="#7D5844"
            opacity="0.22"
            stroke="#9B412B"
            strokeWidth="1.4"
          />
          <line x1="288" y1="430" x2="288" y2="518" stroke="#5A3E31" strokeWidth="1.2" opacity="0.72" />
          <line x1="262" y1="478" x2="314" y2="478" stroke="#5A3E31" strokeWidth="1.2" opacity="0.72" />
          {/* Left terracotta flower pot */}
          <path d="M276 520 H300 L296 534 H280 Z" fill="#B6553C" />
          <circle cx="288" cy="516" r="8" fill="#5D745B" />

          {/* Right Tlaquepaque Adobe Building Wing */}
          <path d="M570 900 V336 H900 V900 Z" fill="#ECDEC9" stroke="#A44A34" strokeWidth="1.5" />
          {/* Sloped terracotta clay-tile roof right */}
          <path d="M564 340 L735 274 L912 340 Z" fill="#B6553C" />
          <path d="M564 340 H912" stroke="#8C3824" strokeWidth="2.4" />

          {/* Right arched balcony window with wrought-iron railing */}
          <path
            d="M586 518 V446 C586 424, 638 424, 638 446 V518 Z"
            fill="#7D5844"
            opacity="0.22"
            stroke="#9B412B"
            strokeWidth="1.4"
          />
          <rect x="578" y="508" width="68" height="22" stroke="#5A3E31" strokeWidth="1.4" fill="none" />
          <line x1="592" y1="508" x2="592" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="606" y1="508" x2="606" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="620" y1="508" x2="620" y2="530" stroke="#5A3E31" strokeWidth="1.2" />
          <line x1="634" y1="508" x2="634" y2="530" stroke="#5A3E31" strokeWidth="1.2" />

          {/* Central Tlaquepaque Grand Stone Archway connecting Left & Right Adobe Buildings */}
          <path
            d="M332 900 V466 C332 332, 568 332, 568 466 V900 H592 V326 H308 V900 Z"
            fill="#F4E8D9"
          />
          {/* Top terracotta crest moulding over the archway */}
          <rect x="304" y="318" width="292" height="10" rx="2" fill="#B6553C" />
          {/* Double-line carved arch trim */}
          <path
            d="M334 900 V468 C334 338, 566 338, 566 468 V900"
            stroke="#A44A34"
            strokeWidth="2.8"
            fill="none"
          />
          <path
            d="M346 900 V472 C346 352, 554 352, 554 472 V900"
            stroke="#C59B4E"
            strokeWidth="1.2"
            opacity="0.72"
            fill="none"
          />

          {/* Hanging warm Vietnamese/Taiwanese silk lanterns beneath the archway */}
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

        {/* Layer 3A: Lush Foreground Sycamore Greenery & Climbing Vines — LEFT (parts open!) */}
        <svg
          className="wt-layer wt-greenery-left"
          viewBox="0 0 460 900"
          preserveAspectRatio="xMinYMid slice"
          fill="none"
        >
          <path
            d="M-20 0 H315 C255 92, 208 175, 146 250 C92 315, 68 395, 56 490 C44 590, 96 675, 142 772 C168 825, 192 865, 212 900 H-20 Z"
            fill="#445843"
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
          {/* Warm terracotta & bougainvillea blossoms tucked in the foliage */}
          <circle cx="208" cy="174" r="8" fill="#E19168" />
          <circle cx="154" cy="250" r="7" fill="#C94836" opacity="0.9" />
          <circle cx="114" cy="616" r="8" fill="#E19168" />
          <circle cx="158" cy="712" r="7" fill="#C94836" opacity="0.9" />
          {/* Trailing vine stems */}
          <path d="M232 36 Q216 118 236 212 Q248 274 226 340" stroke="#364735" strokeWidth="2" />
          <path d="M174 18 Q154 108 170 202" stroke="#364735" strokeWidth="1.6" />
        </svg>

        {/* Layer 3B: Lush Foreground Sycamore Greenery & Climbing Vines — RIGHT (parts open!) */}
        <svg
          className="wt-layer wt-greenery-right"
          viewBox="0 0 460 900"
          preserveAspectRatio="xMaxYMid slice"
          fill="none"
        >
          <path
            d="M480 0 H145 C205 92, 252 175, 314 250 C368 315, 392 395, 404 490 C416 590, 364 675, 318 772 C292 825, 268 865, 248 900 H480 Z"
            fill="#445843"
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
          <path d="M286 18 Q306 108 290 202" stroke="#364735" strokeWidth="1.6" />
        </svg>

        {/* Soft warm atmospheric veil during Act 1 that lifts cleanly during Act 2 */}
        <div className="wt-veil" />

        {/* Walkthrough Welcome Crest floating through the archway in Act 2 */}
        <div className="wt-welcome-banner">
          <p className="wt-welcome-kicker">WELCOME TO TLAQUEPAQUE · SEDONA</p>
          <h2 className="wt-welcome-names">
            {wedding.partnerOne} &amp; {wedding.partnerTwo}
          </h2>
          <p className="wt-welcome-date">{wedding.weddingDateLabel}</p>
        </div>
      </div>

      {/* ACT 1: THE DIGITAL YES–INSPIRED SEALED ENVELOPE & 囍 WAX SEAL */}
      <div className="envelope-stage">
        <div className="envelope-caption">
          <p className="envelope-kicker">TRÂN TRỌNG KÍNH MỜI · 誠摯邀請</p>
          <h1 className="envelope-heading">
            {wedding.partnerOne} <span>&amp;</span> {wedding.partnerTwo}
          </h1>
        </div>

        <button
          id="open-envelope-btn"
          type="button"
          className="envelope-button"
          onClick={handleOpenEnvelope}
          aria-label="Tap the Double Happiness wax seal to open your wedding invitation"
        >
          <div className="envelope-3d">
            {/* Inner envelope liner (Vietnamese lotus & Taiwanese plum blossom pattern) */}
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

            {/* Embossed Invitation Card that glides UP out of the pocket! */}
            <div className="envelope-card-insert">
              <div className="insert-border">
                <p className="insert-kicker">TLAQUEPAQUE · SEDONA</p>
                <div className="insert-names">
                  {wedding.partnerOne} &amp; {wedding.partnerTwo}
                </div>
                <p className="insert-date">{wedding.weddingDateLabel}</p>
              </div>
            </div>

            {/* Front envelope pocket folds */}
            <div className="envelope-pocket-left" />
            <div className="envelope-pocket-right" />
            <div className="envelope-pocket-bottom" />

            {/* Top 3D-hinging triangular flap */}
            <div className="envelope-flap" />

            {/* Tactile Vermilion Double Happiness Wax Seal */}
            <div className="wax-seal">
              <span className="wax-seal-inner">囍</span>
            </div>
          </div>
        </button>

        <p className="envelope-hint">
          {phase === 'sealed'
            ? 'Tap the 囍 wax seal to open & enter Tlaquepaque'
            : phase === 'opening'
              ? 'Opening your invitation…'
              : 'Entering Tlaquepaque, Sedona…'}
        </p>
      </div>
    </div>
  );
}
