import React from 'react';

/**
 * Simple, clean 2D flat-print illustration of Sedona's Cathedral Rock & red rock mesas
 * woven with two warm floating lanterns and minimalist desert flora.
 */
export function SedonaRedRocksArt({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 720 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Minimal 2D illustration of Sedona red rock mesas at sunset with floating lanterns"
    >
      {/* Warm desert sky wash */}
      <rect width="720" height="300" rx="4" fill="#F4EBE0" />
      {/* Soft sunset band */}
      <rect y="140" width="720" height="160" fill="#EEDBC8" opacity="0.65" />

      {/* Warm desert sun disk */}
      <circle cx="360" cy="126" r="54" fill="#DF8E66" opacity="0.48" />
      <circle cx="360" cy="126" r="36" fill="#D47452" opacity="0.65" />

      {/* Minimal Taiwanese/Vietnamese cloud wisps (2D monoline) */}
      <path
        d="M112 78 C126 78, 132 68, 148 68 C162 68, 168 78, 184 78 C196 78, 200 72, 210 72"
        stroke="#C59B4E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M518 86 C532 86, 538 76, 554 76 C568 76, 574 86, 592 86"
        stroke="#C59B4E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Distant sandstone ridge */}
      <path
        d="M0 220 L82 174 L144 176 L195 148 L244 152 L288 184 L420 186 L486 144 L548 142 L614 178 L720 164 L720 300 L0 300 Z"
        fill="#D89E7E"
        opacity="0.58"
      />

      {/* Iconic Cathedral Rock silhouette — clean 2D flat terracotta shapes */}
      <path
        d="M150 245 L212 184 L224 128 L248 118 L260 132 L274 102 L298 100 L312 128 L334 152 L348 110 L372 104 L388 122 L404 94 L428 96 L444 134 L468 138 L496 186 L556 245 Z"
        fill="#B6553C"
      />
      {/* Subtle faceted shadow plane on Cathedral Rock */}
      <path
        d="M274 102 L298 100 L312 128 L296 245 L245 245 L260 132 Z"
        fill="#9B412B"
        opacity="0.45"
      />
      <path
        d="M404 94 L428 96 L444 134 L468 138 L496 186 L556 245 L418 245 Z"
        fill="#9B412B"
        opacity="0.4"
      />

      {/* Foreground mesa ledges */}
      <path
        d="M0 242 Q125 224 245 244 Q395 266 530 238 Q630 220 720 236 L720 300 L0 300 Z"
        fill="#8E3B28"
      />
      <path
        d="M0 264 Q190 250 360 268 Q540 284 720 260 L720 300 L0 300 Z"
        fill="#5C6E5B"
        opacity="0.88"
      />

      {/* Fine horizontal contour lines (printmaking detail) */}
      <path d="M236 168 L302 168" stroke="#F4EBE0" strokeWidth="1" opacity="0.45" />
      <path d="M396 154 L452 154" stroke="#F4EBE0" strokeWidth="1" opacity="0.45" />
      <path d="M188 210 L276 210" stroke="#F4EBE0" strokeWidth="1" opacity="0.35" />

      {/* Minimal 2D desert agave silhouettes */}
      <g stroke="#2F3B2E" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.72">
        <path d="M78 276 Q74 252 62 242" />
        <path d="M78 276 Q78 248 78 236" />
        <path d="M78 276 Q83 252 94 244" />
        <path d="M78 276 Q70 260 54 258" />
        <path d="M78 276 Q86 260 102 258" />
      </g>
      <g stroke="#2F3B2E" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.72">
        <path d="M640 274 Q636 254 626 246" />
        <path d="M640 274 Q640 250 640 240" />
        <path d="M640 274 Q644 254 654 246" />
      </g>

      {/* Two simple floating Vietnamese/Taiwanese sky lanterns */}
      <g>
        <path d="M138 118 C138 106, 156 106, 156 118 L153 132 L141 132 Z" fill="#C94836" />
        <line x1="147" y1="108" x2="147" y2="132" stroke="#F4EBE0" strokeWidth="0.9" opacity="0.7" />
        <rect x="143" y="132" width="8" height="2.2" fill="#C59B4E" />
        <line x1="147" y1="134.2" x2="147" y2="141" stroke="#C59B4E" strokeWidth="1" />
      </g>
      <g>
        <path d="M570 102 C570 92, 585 92, 585 102 L582.5 113 L572.5 113 Z" fill="#C94836" opacity="0.92" />
        <line x1="577.5" y1="94" x2="577.5" y2="113" stroke="#F4EBE0" strokeWidth="0.9" opacity="0.7" />
        <rect x="574" y="113" width="7" height="2" fill="#C59B4E" />
        <line x1="577.5" y1="115" x2="577.5" y2="120" stroke="#C59B4E" strokeWidth="0.9" />
      </g>

      {/* Subtle architectural double border */}
      <rect
        x="10"
        y="10"
        width="700"
        height="280"
        rx="2"
        stroke="#A44A34"
        strokeWidth="0.9"
        opacity="0.35"
      />
    </svg>
  );
}

/**
 * Clean 2D vermilion ink-chop seal stamp with Double Happiness (囍 / Song Hỷ).
 */
export function DoubleHappinessSeal({ size = 56, stamped = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${stamped ? 'seal-stamped' : ''} ${className}`}
      role="img"
      aria-label="Double Happiness wedding seal"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="6"
        fill="#A83226"
        stroke="#8B241B"
        strokeWidth="1.5"
      />
      <rect
        x="7"
        y="7"
        width="50"
        height="50"
        rx="3"
        stroke="#F8F3EC"
        strokeWidth="1.2"
        opacity="0.88"
      />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="#F8F3EC"
        fontSize="30"
        fontFamily="'Noto Serif TC', serif"
        fontWeight="500"
      >
        囍
      </text>
    </svg>
  );
}

/**
 * Minimal 2D Vietnamese lotus blossom + Taiwanese plum blossom sprig divider.
 */
export function LotusPlumDivider({ className = '' }) {
  return (
    <svg
      className={className}
      width="240"
      height="32"
      viewBox="0 0 240 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left stem & tiny plum blossom */}
      <line x1="12" y1="16" x2="88" y2="16" stroke="#C59B4E" strokeWidth="1" opacity="0.7" />
      <circle cx="52" cy="11" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="56" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="48" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />

      {/* Center minimalist 2D Vietnamese lotus */}
      <path
        d="M120 6 C125 13, 125 20, 120 25 C115 20, 115 13, 120 6 Z"
        fill="#F2DFD3"
        stroke="#A83226"
        strokeWidth="1.2"
      />
      <path
        d="M120 25 C112 22, 107 16, 108 10 C114 12, 118 17, 120 25 Z"
        fill="#F8F3EC"
        stroke="#A83226"
        strokeWidth="1.2"
      />
      <path
        d="M120 25 C128 22, 133 16, 132 10 C126 12, 122 17, 120 25 Z"
        fill="#F8F3EC"
        stroke="#A83226"
        strokeWidth="1.2"
      />
      <path
        d="M104 24 Q120 29 136 24"
        stroke="#5C6E5B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Right stem & tiny plum blossom */}
      <line x1="152" y1="16" x2="228" y2="16" stroke="#C59B4E" strokeWidth="1" opacity="0.7" />
      <circle cx="188" cy="11" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="192" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="184" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />
    </svg>
  );
}

/**
 * Crisp 2D monoline illustrations for the wedding day timeline moments.
 */
export function EventIllustration({ type }) {
  switch (type) {
    case 'chapel':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F4EBE0" />
          {/* Tlaquepaque stone chapel silhouette */}
          <path
            d="M22 58 V35 L40 21 L58 35 V58 Z"
            fill="#D89E7E"
            opacity="0.25"
            stroke="#9B412B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Bell archway at crest */}
          <path d="M36 24 V17 Q40 13 44 17 V24" stroke="#9B412B" strokeWidth="1.4" />
          <circle cx="40" cy="19.5" r="1.8" fill="#C59B4E" />
          {/* Arched wooden chapel door */}
          <path
            d="M34 58 V44 Q40 38 46 44 V58"
            fill="#A83226"
            opacity="0.2"
            stroke="#9B412B"
            strokeWidth="1.4"
          />
          <line x1="18" y1="58" x2="62" y2="58" stroke="#9B412B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'cocktail':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#ECF1EC" />
          {/* Coupe glass */}
          <path
            d="M24 28 H56 C55 39, 49 44, 40 44 C31 44, 25 39, 24 28 Z"
            fill="#D96B4F"
            opacity="0.22"
            stroke="#445744"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="40" y1="44" x2="40" y2="59" stroke="#445744" strokeWidth="1.5" />
          <line x1="31" y1="59" x2="49" y2="59" stroke="#445744" strokeWidth="1.5" strokeLinecap="round" />
          {/* Citrus garnish & bubbles */}
          <circle cx="52" cy="26" r="4.5" stroke="#C59B4E" strokeWidth="1.3" />
          <circle cx="35" cy="21" r="1.4" fill="#A83226" />
          <circle cx="43" cy="18" r="1.2" fill="#C59B4E" />
        </svg>
      );
    case 'ceremony':
    case 'mesa':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F4E7DD" />
          {/* Sun & Tlaquepaque ceremony arch */}
          <circle cx="40" cy="30" r="9" fill="#DF8E66" opacity="0.5" />
          <path
            d="M22 57 V36 C22 24, 58 24, 58 36 V57"
            stroke="#9B412B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Minimal lotus/floral crest on arch */}
          <path d="M40 21 C43 25, 43 28, 40 31 C37 28, 37 25, 40 21 Z" fill="#A83226" opacity="0.85" />
          <path d="M31 57 L36 47 L40 50 L45 45 L50 57" stroke="#5C6E5B" strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="16" y1="57" x2="64" y2="57" stroke="#9B412B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'dinner':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F3ECE3" />
          {/* Stoneware dinner plate */}
          <circle cx="38" cy="43" r="15" fill="#F8F3EC" stroke="#9B412B" strokeWidth="1.5" />
          <circle cx="38" cy="43" r="10" stroke="#C59B4E" strokeWidth="1.1" opacity="0.8" />
          {/* Pair of chopsticks resting across right side */}
          <line x1="56" y1="22" x2="52" y2="58" stroke="#5A3E31" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="61" y1="23" x2="56" y2="58" stroke="#5A3E31" strokeWidth="1.4" strokeLinecap="round" />
          {/* Warm toast / speech sparkle above */}
          <path d="M38 19 V24 M35.5 21.5 H40.5" stroke="#A83226" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'dance':
    case 'lantern':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F4EBE0" />
          {/* Glowing lanterns & musical note */}
          <line x1="30" y1="14" x2="30" y2="22" stroke="#A83226" strokeWidth="1.3" />
          <ellipse cx="30" cy="34" rx="11" ry="11" fill="#D96B4F" opacity="0.24" stroke="#A83226" strokeWidth="1.4" />
          <line x1="30" y1="45" x2="30" y2="52" stroke="#C59B4E" strokeWidth="1.3" />
          {/* Music note */}
          <path d="M49 52 V30 L60 27 V48" stroke="#445744" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="46.5" cy="52.5" r="3.2" fill="#445744" />
          <circle cx="57.5" cy="48.5" r="3.2" fill="#445744" />
        </svg>
      );
    default:
      // sparklers
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F6ECE4" />
          {/* Crossed sparkler wands */}
          <line x1="25" y1="59" x2="45" y2="33" stroke="#5A3E31" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="55" y1="59" x2="35" y2="33" stroke="#5A3E31" strokeWidth="1.6" strokeLinecap="round" />
          {/* Clean 2D geometric star bursts */}
          <g stroke="#C59B4E" strokeWidth="1.5" strokeLinecap="round">
            <line x1="40" y1="17" x2="40" y2="27" />
            <line x1="35" y1="22" x2="45" y2="22" />
            <line x1="36.5" y1="18.5" x2="43.5" y2="25.5" />
            <line x1="43.5" y1="18.5" x2="36.5" y2="25.5" />
          </g>
          <g stroke="#A83226" strokeWidth="1.3" strokeLinecap="round">
            <line x1="26" y1="28" x2="26" y2="34" />
            <line x1="23" y1="31" x2="29" y2="31" />
            <line x1="54" y1="28" x2="54" y2="34" />
            <line x1="51" y1="31" x2="57" y2="31" />
          </g>
        </svg>
      );
  }
}

/**
 * Minimal geometric corner ornament inspired by Taiwanese/Vietnamese latticework.
 */
export function CornerLattice({ className = '' }) {
  return (
    <svg
      className={className}
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 25 V1 H25 M1 9 H9 V1 M1 17 H5 V13"
        stroke="#B6553C"
        strokeWidth="1.1"
        opacity="0.45"
      />
    </svg>
  );
}
