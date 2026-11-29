import React from 'react';

/**
 * Handcrafted 2D flat-print illustration framing Sedona's Cathedral Rock red mesas
 * through Tlaquepaque Arts & Shopping Village's iconic stucco archway, bell tower,
 * sycamore branches, and gently floating Vietnamese/Taiwanese sky lanterns.
 */
export function SedonaRedRocksArt({ className = '' }) {
  return (
    <svg
      className={`scene-svg ${className}`}
      viewBox="0 0 720 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="2D illustration of Sedona red rocks viewed through a Tlaquepaque archway with bell tower, sycamore leaves, and floating lanterns"
    >
      <defs>
        <clipPath id="tlaquepaque-arch-clip">
          <path d="M96 310 V142 C96 54, 624 54, 624 142 V310 Z" />
        </clipPath>
      </defs>

      {/* Outer Tlaquepaque warm adobe stucco surround */}
      <rect width="720" height="320" rx="10" fill="#EFE4D6" />

      {/* Subtle adobe plaster texture bands */}
      <rect x="0" y="0" width="720" height="320" rx="10" fill="#E6D4C0" opacity="0.28" />

      {/* Scenic Sedona view clipped inside the Tlaquepaque arch */}
      <g clipPath="url(#tlaquepaque-arch-clip)">
        {/* Golden desert sunset sky */}
        <rect x="90" y="30" width="540" height="285" fill="#F8EEE2" />
        <rect x="90" y="135" width="540" height="180" fill="#F0D8C2" opacity="0.72" />

        {/* Pulsing warm Sedona sun */}
        <g className="anim-sun-glow">
          <circle cx="360" cy="144" r="56" fill="#E3976F" opacity="0.34" />
          <circle cx="360" cy="144" r="36" fill="#D57552" opacity="0.62" />
        </g>

        {/* Drifting minimalist Asian cloud wisps */}
        <g className="anim-cloud-slow">
          <path
            d="M154 114 C166 114, 172 105, 186 105 C198 105, 204 114, 218 114"
            stroke="#C59B4E"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M494 120 C508 120, 514 111, 528 111 C540 111, 546 120, 560 120"
            stroke="#C59B4E"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>

        {/* Distant canyon ridge */}
        <path
          d="M90 232 L152 190 L212 192 L258 166 L300 172 L344 198 L442 196 L496 162 L552 166 L630 194 L630 315 L90 315 Z"
          fill="#D99F7F"
          opacity="0.58"
        />

        {/* Cathedral Rock 2D faceted red rock butte */}
        <path
          d="M182 258 L234 202 L248 152 L270 144 L282 156 L296 128 L318 126 L330 152 L348 172 L362 136 L384 132 L398 148 L414 122 L436 124 L450 158 L472 162 L498 206 L546 258 Z"
          fill="#B6553C"
        />
        <path
          d="M296 128 L318 126 L330 152 L316 258 L268 258 L282 156 Z"
          fill="#963D28"
          opacity="0.45"
        />
        <path
          d="M414 122 L436 124 L450 158 L472 162 L498 206 L546 258 L428 258 Z"
          fill="#963D28"
          opacity="0.38"
        />

        {/* Subtle terracotta mesas & Oak Creek sage treeline */}
        <path
          d="M90 256 Q220 238 360 258 Q500 274 630 248 L630 315 L90 315 Z"
          fill="#8E3B28"
        />
        <path
          d="M90 274 Q240 262 360 276 Q490 290 630 270 L630 315 L90 315 Z"
          fill="#556954"
          opacity="0.92"
        />

        {/* Tlaquepaque cobblestone courtyard floor & tiered fountain silhouette */}
        <path d="M90 294 H630 V315 H90 Z" fill="#C9A88A" opacity="0.72" />
        <g opacity="0.88">
          <ellipse cx="360" cy="296" rx="34" ry="5" fill="#E6D5C3" stroke="#9B412B" strokeWidth="1.1" />
          <path d="M342 296 L346 286 H374 L378 296 Z" fill="#DFC8B0" stroke="#9B412B" strokeWidth="1" />
          <path d="M352 286 L354 278 H366 L368 286 Z" fill="#E8D8C6" stroke="#9B412B" strokeWidth="1" />
          <path d="M360 278 V270 M355 273 Q360 267 365 273" stroke="#78928C" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* Floating Vietnamese & Taiwanese warm sky lanterns */}
        <g className="anim-lantern-a">
          <path d="M188 148 C188 136, 206 136, 206 148 L203 162 L191 162 Z" fill="#C94836" />
          <line x1="197" y1="138" x2="197" y2="162" stroke="#F8EEE2" strokeWidth="0.9" opacity="0.72" />
          <rect x="193" y="162" width="8" height="2.2" fill="#C59B4E" />
          <line x1="197" y1="164.2" x2="197" y2="171" stroke="#C59B4E" strokeWidth="1" />
        </g>
        <g className="anim-lantern-b">
          <path d="M518 134 C518 124, 534 124, 534 134 L531.5 146 L520.5 146 Z" fill="#C94836" opacity="0.94" />
          <line x1="526" y1="126" x2="526" y2="146" stroke="#F8EEE2" strokeWidth="0.9" opacity="0.72" />
          <rect x="522.5" y="146" width="7" height="2" fill="#C59B4E" />
          <line x1="526" y1="148" x2="526" y2="154" stroke="#C59B4E" strokeWidth="0.9" />
        </g>
      </g>

      {/* Tlaquepaque Architectural Arch Trim & Wrought-Iron Accent */}
      <path
        d="M96 310 V142 C96 54, 624 54, 624 142 V310"
        stroke="#A44A34"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M104 310 V144 C104 64, 616 64, 616 144 V310"
        stroke="#C59B4E"
        strokeWidth="0.9"
        opacity="0.65"
        fill="none"
      />

      {/* Iconic Tlaquepaque Bell Tower (Campanario) on Left Pillar */}
      <g opacity="0.92">
        <path
          d="M28 310 V120 H74 V310 Z"
          fill="#E7D4BF"
          stroke="#A44A34"
          strokeWidth="1.2"
        />
        {/* Arched bell opening */}
        <path d="M39 162 V140 C39 130, 63 130, 63 140 V162 Z" fill="#F8EEE2" stroke="#A44A34" strokeWidth="1.2" />
        {/* Hanging courtyard bell */}
        <path d="M47 148 Q51 141 55 148 L56.5 154 H45.5 Z" fill="#B88B3E" />
        {/* Terracotta tiled roofline */}
        <path d="M22 120 L51 98 L80 120 Z" fill="#B6553C" />
        <line x1="51" y1="90" x2="51" y2="98" stroke="#A44A34" strokeWidth="1.4" />
        <line x1="47" y1="93" x2="55" y2="93" stroke="#A44A34" strokeWidth="1.4" />
      </g>

      {/* Right Stucco Pillar + Hanging Wrought-Iron Courtyard Lantern */}
      <g opacity="0.92">
        <path
          d="M646 310 V120 H692 V310 Z"
          fill="#E7D4BF"
          stroke="#A44A34"
          strokeWidth="1.2"
        />
        <path d="M640 120 L669 98 L698 120 Z" fill="#B6553C" />
        {/* Wrought-iron bracket & hanging lantern */}
        <path d="M646 154 H628 Q622 154 622 162" stroke="#5A3E31" strokeWidth="1.4" fill="none" />
        <path d="M616 164 H628 L626 180 H618 Z" fill="#E3976F" opacity="0.7" stroke="#5A3E31" strokeWidth="1.2" />
        <line x1="622" y1="162" x2="622" y2="164" stroke="#5A3E31" strokeWidth="1.2" />
      </g>

      {/* Graceful Sycamore & Plum Blossom Corner Sprigs Framing Top of Arch */}
      <g stroke="#556954" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.82">
        <path d="M96 92 Q132 76 164 82" />
        <ellipse cx="126" cy="75" rx="6" ry="3.2" transform="rotate(-18 126 75)" fill="#6C826B" opacity="0.45" />
        <ellipse cx="148" cy="84" rx="6.5" ry="3.2" transform="rotate(14 148 84)" fill="#6C826B" opacity="0.45" />
        <path d="M624 92 Q588 76 556 82" />
        <ellipse cx="594" cy="75" rx="6" ry="3.2" transform="rotate(18 594 75)" fill="#6C826B" opacity="0.45" />
        <ellipse cx="572" cy="84" rx="6.5" ry="3.2" transform="rotate(-14 572 84)" fill="#6C826B" opacity="0.45" />
      </g>

      {/* Subtle outer double stationery hairline */}
      <rect
        x="8"
        y="8"
        width="704"
        height="304"
        rx="6"
        stroke="#A44A34"
        strokeWidth="0.9"
        opacity="0.32"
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
      <line x1="12" y1="16" x2="88" y2="16" stroke="#C59B4E" strokeWidth="1" opacity="0.7" />
      <circle cx="52" cy="11" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="56" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />
      <circle cx="48" cy="14" r="2.2" stroke="#B6553C" strokeWidth="1" />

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
          <path
            d="M22 58 V35 L40 21 L58 35 V58 Z"
            fill="#D89E7E"
            opacity="0.25"
            stroke="#9B412B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M36 24 V17 Q40 13 44 17 V24" stroke="#9B412B" strokeWidth="1.4" />
          <circle cx="40" cy="19.5" r="1.8" fill="#C59B4E" />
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
          <circle cx="40" cy="30" r="9" fill="#DF8E66" opacity="0.5" />
          <path
            d="M22 57 V36 C22 24, 58 24, 58 36 V57"
            stroke="#9B412B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M40 21 C43 25, 43 28, 40 31 C37 28, 37 25, 40 21 Z" fill="#A83226" opacity="0.85" />
          <path d="M31 57 L36 47 L40 50 L45 45 L50 57" stroke="#5C6E5B" strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="16" y1="57" x2="64" y2="57" stroke="#9B412B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'dinner':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F3ECE3" />
          <circle cx="38" cy="43" r="15" fill="#F8F3EC" stroke="#9B412B" strokeWidth="1.5" />
          <circle cx="38" cy="43" r="10" stroke="#C59B4E" strokeWidth="1.1" opacity="0.8" />
          <line x1="56" y1="22" x2="52" y2="58" stroke="#5A3E31" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="61" y1="23" x2="56" y2="58" stroke="#5A3E31" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M38 19 V24 M35.5 21.5 H40.5" stroke="#A83226" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'dance':
    case 'lantern':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F4EBE0" />
          <line x1="30" y1="14" x2="30" y2="22" stroke="#A83226" strokeWidth="1.3" />
          <ellipse cx="30" cy="34" rx="11" ry="11" fill="#D96B4F" opacity="0.24" stroke="#A83226" strokeWidth="1.4" />
          <line x1="30" y1="45" x2="30" y2="52" stroke="#C59B4E" strokeWidth="1.3" />
          <path d="M49 52 V30 L60 27 V48" stroke="#445744" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="46.5" cy="52.5" r="3.2" fill="#445744" />
          <circle cx="57.5" cy="48.5" r="3.2" fill="#445744" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className="event-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="#F6ECE4" />
          <line x1="25" y1="59" x2="45" y2="33" stroke="#5A3E31" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="55" y1="59" x2="35" y2="33" stroke="#5A3E31" strokeWidth="1.6" strokeLinecap="round" />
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
 * Crisp 2D monoline mobile bottom-tab icons.
 */
export function TabIcon({ id }) {
  switch (id) {
    case 'home':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 20 V11 C5 6.5, 19 6.5, 19 11 V20" />
          <path d="M3 20 H21" />
          <path d="M10 20 V14.5 C10 13.2, 14 13.2, 14 14.5 V20" />
        </svg>
      );
    case 'surveys':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 6 H19 C18.5 11.5, 15.5 13.5, 12 13.5 C8.5 13.5, 5.5 11.5, 5 6 Z" />
          <path d="M12 13.5 V20" />
          <path d="M8.5 20 H15.5" />
        </svg>
      );
    case 'trip':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5" />
        </svg>
      );
    case 'explore':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 19 L8.5 9 L12.5 14 L15.5 10 L21 19 Z" />
          <circle cx="17.5" cy="6.5" r="2" />
        </svg>
      );
    default:
      // play
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 L14.2 9.2 L20.5 11.5 L14.2 13.8 L12 20 L9.8 13.8 L3.5 11.5 L9.8 9.2 Z" />
        </svg>
      );
  }
}

/**
 * Lightweight 2D celebratory sparkler & lotus-petal burst shown on RSVP confirm, Trivia finish, or BINGO!
 */
export function CelebrationBurst({ active }) {
  if (!active) return null;
  const particles = [
    { x: '-78px', y: '-54px', rot: '-35deg', color: '#C59B4E', shape: 'star' },
    { x: '76px', y: '-58px', rot: '42deg', color: '#A83226', shape: 'petal' },
    { x: '-96px', y: '8px', rot: '-60deg', color: '#B6553C', shape: 'petal' },
    { x: '98px', y: '10px', rot: '55deg', color: '#C59B4E', shape: 'star' },
    { x: '-56px', y: '-84px', rot: '-18deg', color: '#556954', shape: 'petal' },
    { x: '52px', y: '-86px', rot: '22deg', color: '#D96B4F', shape: 'star' },
    { x: '0px', y: '-94px', rot: '0deg', color: '#C59B4E', shape: 'star' },
    { x: '-62px', y: '44px', rot: '-45deg', color: '#A83226', shape: 'star' },
    { x: '66px', y: '42px', rot: '45deg', color: '#556954', shape: 'petal' },
    { x: '-26px', y: '-68px', rot: '-12deg', color: '#A83226', shape: 'petal' },
    { x: '28px', y: '-68px', rot: '18deg', color: '#C59B4E', shape: 'star' },
  ];

  return (
    <div className="burst-layer" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className={`burst-particle burst-${p.shape}`}
          style={{
            '--tx': p.x,
            '--ty': p.y,
            '--rot': p.rot,
            '--delay': `${(i % 4) * 35}ms`,
            '--col': p.color,
          }}
        />
      ))}
    </div>
  );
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

/**
 * Handcrafted 2D Spanish terracotta scalloped clay-tile roof trim inspired by Tlaquepaque eaves.
 */
export function ClayTileRoofCap({ className = '' }) {
  const tiles = Array.from({ length: 18 }, (_, i) => i * 32);
  return (
    <svg
      className={`clay-tile-cap ${className}`}
      viewBox="0 0 576 22"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <rect width="576" height="8" fill="#B6553C" />
      {tiles.map((x, idx) => (
        <path
          key={x}
          d={`M${x} 7 H${x + 32} V13 C${x + 32} 19, ${x} 19, ${x} 13 Z`}
          fill={idx % 2 === 0 ? '#C45F44' : '#A44630'}
          stroke="#863421"
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}

/**
 * Handcrafted 2D Tlaquepaque Talavera ceramic corner medallion tile.
 */
export function TalaveraTileCorner({ className = '' }) {
  return (
    <svg
      className={`talavera-corner ${className}`}
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 32 V2 H32" stroke="#A84A34" strokeWidth="1.5" opacity="0.65" />
      <path d="M6 26 V6 H26" stroke="#C59B4E" strokeWidth="1" opacity="0.7" />
      <path d="M6 6 C12 6, 16 10, 16 16 C10 16, 6 12, 6 6 Z" fill="#526652" opacity="0.78" />
      <circle cx="10.5" cy="10.5" r="2.2" fill="#F8EFE2" />
      <circle cx="20" cy="10" r="1.8" fill="#B6553C" opacity="0.72" />
      <circle cx="10" cy="20" r="1.8" fill="#B6553C" opacity="0.72" />
    </svg>
  );
}

/**
 * Handcrafted 2D Sedona × Tlaquepaque architectural emblems for the arched alcove info niches.
 */
export function TlaquepaqueInfoEmblem({ kind }) {
  switch (kind) {
    case 'venue':
      return (
        <svg className="alcove-emblem" viewBox="0 0 88 72" fill="none" aria-hidden="true">
          {/* Sedona sun behind bell tower */}
          <circle cx="58" cy="22" r="13" fill="#E6A178" opacity="0.45" />
          {/* Tlaquepaque Campanario Bell Tower & Stone Arch */}
          <path d="M16 62 V34 H72 V62 Z" fill="#F2E2CE" stroke="#9B412B" strokeWidth="1.5" />
          <path d="M12 35 L44 22 L76 35 Z" fill="#B6553C" />
          <path d="M35 26 V13 H53 V26 Z" fill="#F6E8D7" stroke="#9B412B" strokeWidth="1.4" />
          <path d="M32 14 L44 6 L56 14 Z" fill="#B6553C" />
          <path d="M40 23 V18 Q44 15 48 18 V23" fill="#C59B4E" />
          {/* Central arched entry */}
          <path d="M33 62 V45 C33 37, 55 37, 55 45 V62 Z" fill="#7D4A36" opacity="0.22" stroke="#9B412B" strokeWidth="1.5" />
          {/* Sycamore foliage accents */}
          <circle cx="22" cy="54" r="7" fill="#5C735A" opacity="0.88" />
          <circle cx="66" cy="54" r="7" fill="#5C735A" opacity="0.88" />
          <line x1="10" y1="62" x2="78" y2="62" stroke="#9B412B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'travel':
      return (
        <svg className="alcove-emblem" viewBox="0 0 88 72" fill="none" aria-hidden="true">
          <circle cx="44" cy="24" r="14" fill="#E39469" opacity="0.45" />
          {/* Sedona Cathedral Rock Silhouette */}
          <path d="M10 56 L24 34 L31 36 L38 22 L47 22 L53 34 L62 28 L78 56 Z" fill="#B6553C" />
          <path d="M38 22 L47 22 L53 34 L48 56 L32 56 Z" fill="#8C3623" opacity="0.4" />
          {/* Scenic Oak Creek winding road */}
          <path d="M44 56 Q34 61 24 65 H64 Q54 61 44 56 Z" fill="#D5B698" />
          <path d="M44 56 Q42 61 44 65" stroke="#FFF8EF" strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1="10" y1="56" x2="78" y2="56" stroke="#526652" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'attire':
      return (
        <svg className="alcove-emblem" viewBox="0 0 88 72" fill="none" aria-hidden="true">
          {/* Hanging silk lantern & desert agave motif */}
          <line x1="44" y1="8" x2="44" y2="17" stroke="#8B241B" strokeWidth="1.5" />
          <ellipse cx="44" cy="31" rx="16" ry="14" fill="#C94836" opacity="0.92" />
          <ellipse cx="44" cy="31" rx="8" ry="14" stroke="#F4C77E" strokeWidth="1.1" fill="none" />
          <rect x="38" y="16" width="12" height="3" fill="#C59B4E" />
          <rect x="38" y="45" width="12" height="3" fill="#C59B4E" />
          <line x1="44" y1="48" x2="44" y2="59" stroke="#C59B4E" strokeWidth="1.5" />
          {/* Desert sage leaves flanking */}
          <path d="M24 58 Q30 46 38 56" stroke="#526652" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M64 58 Q58 46 50 56" stroke="#526652" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="30" r="3" fill="#C59B4E" opacity="0.7" />
          <circle cx="64" cy="30" r="3" fill="#C59B4E" opacity="0.7" />
        </svg>
      );
    default:
      // hub / courtyard key
      return (
        <svg className="alcove-emblem" viewBox="0 0 88 72" fill="none" aria-hidden="true">
          {/* Tlaquepaque arched courtyard doorway & golden celebration crest */}
          <path d="M22 60 V30 C22 14, 66 14, 66 30 V60 Z" fill="#F4E5D3" stroke="#9B412B" strokeWidth="1.6" />
          <path d="M28 60 V32 C28 20, 60 20, 60 32 V60 Z" stroke="#C59B4E" strokeWidth="1.1" fill="none" />
          <circle cx="44" cy="38" r="12" fill="#A83226" />
          <text x="44" y="43.5" textAnchor="middle" fill="#FCEBD4" fontSize="13" fontFamily="'Noto Serif TC', serif">
            囍
          </text>
          <line x1="14" y1="60" x2="74" y2="60" stroke="#9B412B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Handcrafted Tlaquepaque wrought-iron & adobe courtyard signage plaque.
 */
export function WroughtIronPlaque({ label, subtitle, dark = false }) {
  return (
    <div className={`iron-plaque ${dark ? 'dark' : ''}`}>
      <svg className="iron-scroll left" width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
        <path d="M27 10 H8 C3 10, 2 4, 7 3 C11 2, 12 7, 8 10 C12 13, 11 18, 7 17 C2 16, 3 10, 8 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <div className="iron-plaque-body">
        <span className="iron-plaque-label">{label}</span>
        {subtitle && <span className="iron-plaque-sub">{subtitle}</span>}
      </div>
      <svg className="iron-scroll right" width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
        <path d="M1 10 H20 C25 10, 26 4, 21 3 C17 2, 16 7, 20 10 C16 13, 17 18, 21 17 C26 16, 25 10, 20 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
