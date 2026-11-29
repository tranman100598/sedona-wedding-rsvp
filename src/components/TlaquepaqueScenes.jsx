import React from 'react';

/**
 * Helper: renders warm white Tlaquepaque courtyard bistro string lights
 * mathematically anchored directly onto the exact quadratic Bezier wire
 * so zero bulbs ever float disconnected from the cable.
 */
function BistroString({ x0, y0, cx, cy, x2, y2, count = 9, glow = false }) {
  const bulbs = [];
  for (let i = 1; i <= count; i += 1) {
    const t = i / (count + 1);
    const mt = 1 - t;
    const bx = mt * mt * x0 + 2 * mt * t * cx + t * t * x2;
    const by = mt * mt * y0 + 2 * mt * t * cy + t * t * y2;
    bulbs.push({ bx, by });
  }
  return (
    <g>
      <path
        d={`M${x0} ${y0} Q${cx} ${cy} ${x2} ${y2}`}
        stroke="#2E2622"
        strokeWidth="1.2"
        opacity="0.72"
      />
      {bulbs.map(({ bx, by }, idx) => (
        <g key={idx}>
          <line x1={bx} y1={by} x2={bx} y2={by + 4} stroke="#2E2622" strokeWidth="1.1" />
          {glow && <circle cx={bx} cy={by + 7} r="10" fill="#FFE7A8" opacity="0.28" />}
          <circle cx={bx} cy={by + 7} r="3.1" fill={glow ? '#FFF5D2' : '#FFFDF5'} stroke="#8C6D4F" strokeWidth="0.7" />
        </g>
      ))}
    </g>
  );
}

/**
 * Reusable Grounded 2D Architectural Illustration of Tlaquepaque's Iconic Courtyard
 * Directly modeled on real Tlaquepaque photography (IMG_2987 & IMG_2986):
 * - Sedona Red Rock cliffs rising cleanly in the background sky
 * - Sun-dappled Arizona Sycamore canopy behind the courtyard
 * - Iconic two-story ivy-blanketed 3-arch stucco wall with stone balustrades & 2 round oculus openings
 * - Left timbered overhanging balcony with wrought-iron railing & terracotta potted shrubs on the ground
 * - Right sweeping diagonal stucco staircase & second-story terracotta-tiled colonnade
 * - Center carved stone fountain on a circular Talavera-tiled stone plinth with grounded flower planters
 * - Continuous cobblestone floor grounding every single element (zero floating objects!)
 */
function TlaquepaqueCourtyardArtwork({
  mode = 'day',
  tall = false,
  className = 'scene-diorama-svg',
  fadeColor = '#F8EEE0',
}) {
  const isTwilight = mode === 'twilight';
  const isSunset = mode === 'sunset';

  const skyTop = isTwilight ? '#1E1A2D' : isSunset ? '#CF846A' : '#CFE0EA';
  const skyMid = isTwilight ? '#3F293B' : isSunset ? '#E7A984' : '#F2DEC8';
  const skyBot = isTwilight ? '#693B3F' : isSunset ? '#F4CFA8' : '#F4D5B8';

  const rockFar = isTwilight ? '#4A2B36' : isSunset ? '#A84E3B' : '#CE7D5E';
  const rockMain = isTwilight ? '#391F29' : isSunset ? '#8F3926' : '#B44F35';
  const rockShadow = isTwilight ? '#25121A' : isSunset ? '#6A2718' : '#8A3420';

  const stuccoLight = isTwilight ? '#705D5A' : isSunset ? '#E7D4C0' : '#EFE3D4';
  const stuccoMid = isTwilight ? '#5C4B49' : isSunset ? '#D5BFA9' : '#DFCFC0';
  const stuccoShade = isTwilight ? '#453736' : isSunset ? '#BDA58F' : '#C8B5A2';
  const roofTile = isTwilight ? '#733528' : '#B35037';
  const ivyDark = isTwilight ? '#1F3B22' : '#2C582B';
  const ivyMid = isTwilight ? '#2C4E2E' : '#3E7238';
  const ivyLight = isTwilight ? '#3D663E' : '#58904B';
  const cobbleBase = isTwilight ? '#4E474C' : isSunset ? '#A99C95' : '#B4ACA4';
  const cobbleLine = isTwilight ? '#3B3439' : '#8F867E';

  const archXs = [232, 396, 560]; // 3 symmetrical arches (each width 108)
  const vb = tall ? '0 -160 900 720' : '0 0 900 420';

  return (
    <svg
      className={className}
      viewBox={vb}
      preserveAspectRatio={tall ? 'xMidYMid slice' : 'xMidYMax slice'}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`sky-${mode}-${tall ? 't' : 'w'}`}
          x1="0"
          y1={tall ? '-160' : '0'}
          x2="0"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="56%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
      </defs>

      {/* 1. SEDONA SKY & RED ROCK CLIFFS IN THE BACKGROUND */}
      <rect x="0" y={tall ? '-160' : '0'} width="900" height={tall ? '720' : '420'} fill={`url(#sky-${mode}-${tall ? 't' : 'w'})`} />

      {isTwilight && (
        <g fill="#FCE9C4" opacity="0.88">
          <circle cx="170" cy="34" r="1.6" />
          <circle cx="284" cy="52" r="2" />
          <circle cx="378" cy="28" r="1.5" />
          <circle cx="468" cy="40" r="2.2" />
          <circle cx="566" cy="24" r="1.5" />
          <circle cx="664" cy="48" r="1.9" />
          <circle cx="752" cy="32" r="1.6" />
        </g>
      )}

      {!isTwilight && (
        <g>
          <circle cx="450" cy={isSunset ? 112 : 84} r="58" fill="#F2B080" opacity="0.32" />
          <circle cx="450" cy={isSunset ? 112 : 84} r="32" fill="#DE7E52" opacity="0.54" />
        </g>
      )}

      {/* Distant Sedona Red Rock Mesa Range */}
      <path
        d="M0 164 L96 106 L186 112 L258 68 L322 76 L382 104 L468 98 L546 60 L628 68 L712 108 L814 88 L900 100 V240 H0 Z"
        fill={rockFar}
        opacity="0.72"
      />
      {/* Iconic Sedona Cathedral Rock & Red Sandstone Cliffs rising clearly behind Tlaquepaque */}
      <path
        d="M150 185 L228 112 L262 66 L296 58 L320 78 L348 36 L386 34 L412 72 L444 92 L476 44 L516 40 L544 74 L580 38 L616 44 L648 94 L704 128 L760 185 Z"
        fill={rockMain}
      />
      <path
        d="M348 36 L386 34 L412 72 L396 185 L312 185 L320 78 Z"
        fill={rockShadow}
        opacity="0.4"
      />
      <path
        d="M516 40 L544 74 L580 38 L616 44 L648 94 L704 128 L760 185 L510 185 Z"
        fill={rockShadow}
        opacity="0.3"
      />

      {/* 2. GIANT SYCAMORE TREE CANOPY BEHIND THE COURTYARD WALL */}
      <path
        d="M156 122 C188 76, 256 64, 318 86 C356 54, 434 50, 488 78 C544 50, 622 58, 668 88 C716 74, 758 88, 782 126 V268 H156 Z"
        fill={isTwilight ? '#243C26' : '#5E8A49'}
      />
      <path
        d="M210 124 C254 88, 332 82, 388 102 C434 74, 518 76, 568 104 C620 82, 690 92, 728 128 V240 H210 Z"
        fill={isTwilight ? '#304D32' : '#7BA65C'}
        opacity="0.72"
      />

      {/* 3. CONTINUOUS COBBLESTONE COURTYARD FLOOR (Grounds EVERY building, stair, pot & fountain!) */}
      <rect x="0" y="268" width="900" height={tall ? '300' : '152'} fill={cobbleBase} />
      <g stroke={cobbleLine} strokeWidth="1" opacity="0.42">
        <line x1="0" y1="286" x2="900" y2="286" />
        <line x1="0" y1="306" x2="900" y2="306" />
        <line x1="0" y1="328" x2="900" y2="328" />
        <line x1="0" y1="352" x2="900" y2="352" />
        <line x1="0" y1="378" x2="900" y2="378" />
        <line x1="0" y1="408" x2="900" y2="408" />
        {tall && (
          <>
            <line x1="0" y1="442" x2="900" y2="442" />
            <line x1="0" y1="480" x2="900" y2="480" />
            <line x1="0" y1="522" x2="900" y2="522" />
          </>
        )}
        {/* Subtle perspective stone paver joints */}
        <line x1="250" y1="268" x2="40" y2={tall ? '560' : '420'} />
        <line x1="350" y1="268" x2="230" y2={tall ? '560' : '420'} />
        <line x1="450" y1="268" x2="450" y2={tall ? '560' : '420'} />
        <line x1="550" y1="268" x2="670" y2={tall ? '560' : '420'} />
        <line x1="650" y1="268" x2="860" y2={tall ? '560' : '420'} />
      </g>

      {/* 4. BACK TWO-STORY IVY-BLANKETED THREE-ARCH WALL (Exact match to IMG_2987 & IMG_2986!) */}
      <g>
        {/* Solid warm sandstone stucco wall planted squarely on y=268 */}
        <rect x="190" y="106" width="520" height="162" fill={stuccoMid} stroke={stuccoShade} strokeWidth="1.2" />

        {/* Dense multi-layer emerald climbing ivy blanketing the entire 2-story bridge wall */}
        <path
          d="M188 110 C206 102, 238 104, 268 106 H634 C664 104, 692 102, 712 110 V268 H188 Z"
          fill={ivyDark}
        />
        <path
          d="M192 114 H708 V224 C676 232, 622 222, 570 228 C510 234, 444 222, 386 228 C320 234, 246 226, 192 222 Z"
          fill={ivyMid}
          opacity="0.92"
        />
        {/* Sunlit upper ivy texture clusters strictly along the wall face */}
        <path
          d="M204 114 H696 V142 C640 148, 578 136, 514 144 C450 150, 382 138, 318 144 C264 148, 224 142, 204 138 Z"
          fill={ivyLight}
          opacity="0.72"
        />

        {/* Two iconic round oculus portholes in the upper ivy wall */}
        {[368, 532].map((ox) => (
          <g key={ox}>
            <circle cx={ox} cy="127" r="10.5" fill={stuccoLight} stroke={ivyDark} strokeWidth="2" />
            <circle cx={ox} cy="127" r="8" fill={isTwilight ? '#342436' : '#DCE7C4'} />
          </g>
        ))}

        {/* 3 UPPER ROUNDED ARCHES with Carved Stone Balustrades */}
        {archXs.map((ax) => (
          <g key={`up-${ax}`}>
            {/* Sunlit courtyard sky/sycamore foliage seen cleanly through the arch opening */}
            <path
              d={`M${ax} 204 V166 C${ax} 136, ${ax + 108} 136, ${ax + 108} 166 V204 Z`}
              fill={isTwilight ? '#4B333E' : '#DCE7BE'}
              stroke={stuccoLight}
              strokeWidth="3.5"
            />
            {/* Distant pale sycamore branch peeking through center arch */}
            {ax === 396 && (
              <path d="M430 184 Q452 162 478 156" stroke={isTwilight ? '#5F4C50' : '#D5C9B6'} strokeWidth="5" strokeLinecap="round" />
            )}
            {/* Warm inner glow in twilight */}
            {isTwilight && (
              <path
                d={`M${ax + 4} 202 V168 C${ax + 4} 142, ${ax + 104} 142, ${ax + 104} 168 V202 Z`}
                fill="#F0B76A"
                opacity="0.24"
              />
            )}
            {/* Carved stone balustrade railing seated firmly on arch sill y=204 */}
            <rect x={ax} y="182" width="108" height="22" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1" />
            <rect x={ax} y="182" width="108" height="4" fill={stuccoMid} />
            <rect x={ax} y="200" width="108" height="4" fill={stuccoShade} />
            {[12, 24, 36, 48, 60, 72, 84, 96].map((dx) => (
              <rect
                key={dx}
                x={ax + dx - 2}
                y="186"
                width="4"
                height="14"
                rx="1"
                fill={isTwilight ? '#3B2B30' : '#7D6A5A'}
                opacity="0.58"
              />
            ))}
          </g>
        ))}

        {/* 3 LOWER SHADED COURTYARD PASSAGE ARCHES grounded directly on cobblestone y=268 */}
        {archXs.map((ax) => (
          <g key={`lo-${ax}`}>
            <path
              d={`M${ax} 268 V238 C${ax} 214, ${ax + 108} 214, ${ax + 108} 238 V268 Z`}
              fill={isTwilight ? '#3B282E' : '#7D6556'}
              stroke={stuccoMid}
              strokeWidth="3"
            />
            {/* Sunlit inner passage & archway depth */}
            <path
              d={`M${ax + 14} 268 V244 C${ax + 14} 226, ${ax + 94} 226, ${ax + 94} 244 V268 Z`}
              fill={isTwilight ? '#6E473D' : '#C8B29A'}
              opacity={isTwilight ? 0.45 : 0.72}
            />
            {/* Subtle warm doorway illumination inside arches at twilight */}
            {isTwilight && (
              <rect x={ax + 38} y="242" width="32" height="26" rx="14" fill="#F6C273" opacity="0.34" />
            )}
          </g>
        ))}

        {/* Ivy-wrapped stucco piers between lower arches grounded on y=268 */}
        <rect x="342" y="218" width="46" height="50" fill={ivyMid} />
        <rect x="506" y="218" width="46" height="50" fill={ivyMid} />
      </g>

      {/* 5. LEFT TIMBERED BALCONY, WROUGHT-IRON RAILING & GROUNDED TERRACOTTA SHRUB PLANTERS */}
      <g>
        {/* Solid left two-story stucco building anchored on y=268..330 */}
        <path d="M0 328 V0 H194 V276 L0 328 Z" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.4" />
        {/* Upper arched window behind balcony */}
        <path
          d="M20 144 V56 C20 26, 94 26, 94 56 V144 Z"
          fill={isTwilight ? '#F3BC6B' : '#4C3B34'}
          opacity={isTwilight ? 0.52 : 0.4}
          stroke={stuccoShade}
          strokeWidth="2"
        />
        {/* Dark timber balcony soffit & carved wooden corbel beams anchored solidly into left wall */}
        <path d="M0 140 L194 176 V192 L0 162 Z" fill="#3B2E28" />
        {[24, 58, 92, 126, 160].map((cx, i) => (
          <path
            key={cx}
            d={`M${cx} ${156 + i * 6} L${cx + 18} ${160 + i * 6} V${172 + i * 6} L${cx} ${166 + i * 6} Z`}
            fill="#2B211D"
          />
        ))}
        {/* Sloped dark-timber balcony roof overhang at upper-left */}
        <path d="M0 0 H156 L198 76 L0 30 Z" fill="#382B25" />
        <path d="M148 0 H164 L204 76 H190 Z" fill={roofTile} />
        {/* Black wrought-iron balcony railing */}
        <path d="M0 86 L194 134" stroke="#231D1B" strokeWidth="2.2" />
        <path d="M0 138 L194 174" stroke="#231D1B" strokeWidth="2.2" />
        {[18, 44, 70, 96, 122, 148, 174].map((rx, i) => (
          <line key={rx} x1={rx} y1={90 + i * 6.5} x2={rx} y2={141 + i * 5} stroke="#231D1B" strokeWidth="1.5" />
        ))}
        {/* Terracotta pots seated firmly ON the balcony ledge */}
        {[128, 154, 176].map((px, i) => (
          <g key={px}>
            <path d={`M${px - 7} ${148 + i * 5} H${px + 7} L${px + 5} ${160 + i * 5} H${px - 5} Z`} fill="#B6553C" />
            <circle cx={px} cy={145 + i * 5} r="6" fill={ivyMid} />
          </g>
        ))}

        {/* Grounded row of big terracotta clay pots with rounded green courtyard shrubs along left wall */}
        {[
          { x: 146, y: 282, r: 22 },
          { x: 96, y: 298, r: 28 },
          { x: 34, y: 318, r: 34 },
        ].map((p) => (
          <g key={p.x}>
            {/* Contact shadow on cobblestones */}
            <ellipse cx={p.x} cy={p.y + 4} rx={p.r * 0.72} ry="6" fill="#2A201A" opacity="0.22" />
            {/* Terracotta pot seated squarely on cobblestones */}
            <path
              d={`M${p.x - p.r * 0.65} ${p.y - p.r * 0.7} H${p.x + p.r * 0.65} L${p.x + p.r * 0.48} ${p.y + 3} H${p.x - p.r * 0.48} Z`}
              fill="#B96548"
              stroke="#8A442D"
              strokeWidth="1.2"
            />
            {/* Lush trimmed rounded green shrub */}
            <circle cx={p.x} cy={p.y - p.r * 1.15} r={p.r} fill={ivyDark} />
            <circle cx={p.x - p.r * 0.2} cy={p.y - p.r * 1.28} r={p.r * 0.78} fill={ivyMid} />
            <circle cx={p.x - p.r * 0.3} cy={p.y - p.r * 1.4} r={p.r * 0.45} fill={ivyLight} opacity="0.7" />
          </g>
        ))}
      </g>

      {/* 6. RIGHT SWEEPING DIAGONAL STUCCO STAIRCASE & SECOND-STORY TILED COLONNADE */}
      <g>
        {/* Solid right two-story building & colonnade */}
        <path d="M706 276 V92 L900 34 V328 L706 276 Z" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.4" />
        {/* Red Spanish barrel-tile roof eaves right */}
        <path d="M694 96 L900 32 V52 L704 108 Z" fill={roofTile} />
        <path d="M694 96 L900 32" stroke="#7E301F" strokeWidth="2.5" />
        {/* Second-story shaded veranda with thick stucco columns & stone balusters */}
        <path d="M730 176 L900 144 V66 L730 108 Z" fill={isTwilight ? '#3F2D30' : '#6A564B'} opacity="0.65" />
        <rect x="828" y="68" width="24" height="84" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.2" />
        <rect x="752" y="96" width="18" height="72" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.1" />
        <path d="M730 166 L900 134 V166 L730 192 Z" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.2" />

        {/* Iconic sweeping diagonal stucco staircase planted firmly onto cobblestone floor y=288 */}
        <path
          d="M700 164 L836 274 H900 V318 H782 L696 244 Z"
          fill={stuccoMid}
          stroke={stuccoShade}
          strokeWidth="1.4"
        />
        {/* Stair landing side parapet anchored firmly to cobblestone */}
        <path d="M782 270 H900 V318 H782 Z" fill={stuccoLight} stroke={stuccoShade} strokeWidth="1.3" />
        {/* Crisp diagonal stair handrail anchored with vertical iron posts */}
        <path d="M704 166 L824 264" stroke="#2D2624" strokeWidth="2.2" />
        <line x1="728" y1="186" x2="728" y2="206" stroke="#2D2624" strokeWidth="1.4" />
        <line x1="774" y1="224" x2="774" y2="244" stroke="#2D2624" strokeWidth="1.4" />
        <line x1="816" y1="258" x2="816" y2="278" stroke="#2D2624" strokeWidth="1.4" />
        {/* Cascading ivy hugging the stair curve just like IMG_2987 */}
        <path
          d="M684 166 C714 198, 728 232, 718 268 H676 C688 238, 686 202, 672 174 Z"
          fill={ivyMid}
        />
        {/* Grounded terracotta pot sitting on right stair landing */}
        <ellipse cx="868" cy="272" rx="18" ry="4" fill="#2A201A" opacity="0.2" />
        <path d="M852 254 H884 L879 272 H857 Z" fill="#B86043" stroke="#853D27" strokeWidth="1.1" />
        <circle cx="868" cy="248" r="10" fill={ivyMid} />
        <circle cx="864" cy="244" r="3.5" fill="#DF567C" />
        <circle cx="873" cy="246" r="3" fill="#F0925D" />
      </g>

      {/* 7. OVERHEAD TLAQUEPAQUE BISTRO STRING LIGHTS (Mathematically attached to the wire — ZERO floating bulbs!) */}
      <BistroString
        x0={164}
        y0={128}
        cx={446}
        cy={192}
        x2={724}
        y2={134}
        count={9}
        glow={isTwilight || isSunset}
      />
      {isTwilight && (
        <BistroString
          x0={190}
          y0={178}
          cx={450}
          cy={226}
          x2={710}
          y2={178}
          count={7}
          glow
        />
      )}

      {/* 8. CENTER FOREGROUND: CARVED STONE FOUNTAIN ON TALAVERA-TILED PLINTH & GROUNDED FLOWER POTS (Exact match to IMG_2986 & IMG_2987!) */}
      <g>
        {/* Ground contact shadow beneath circular stone plinth */}
        <ellipse cx="366" cy="376" rx="146" ry="30" fill="#2A201A" opacity="0.22" />
        {/* Circular Stepped Stone Plinth seated solidly on cobblestone */}
        <ellipse cx="366" cy="368" rx="138" ry="26" fill={stuccoShade} stroke="#7A6B5F" strokeWidth="1.4" />
        <ellipse cx="366" cy="362" rx="134" ry="23" fill={stuccoLight} stroke="#8E7E70" strokeWidth="1.2" />

        {/* Round Carved Stone Fountain Basin resting squarely on plinth */}
        <path
          d="M266 322 V352 C266 368, 466 368, 466 352 V322 Z"
          fill={stuccoMid}
          stroke="#7E6E61"
          strokeWidth="1.4"
        />
        {/* Iconic Blue-and-White Mexican Talavera Tile Trim Band at fountain base */}
        <path
          d="M276 346 C318 361, 414 361, 456 346 V355 C414 370, 318 370, 276 355 Z"
          fill="#2D4A66"
          opacity="0.88"
        />
        <path
          d="M286 351 C324 364, 408 364, 446 351"
          stroke="#F7EFE4"
          strokeWidth="2.4"
          strokeDasharray="4 5"
          opacity="0.85"
        />
        {/* Fountain basin rim & shimmering water */}
        <ellipse cx="366" cy="322" rx="100" ry="18" fill={stuccoLight} stroke="#7E6E61" strokeWidth="1.5" />
        <ellipse cx="366" cy="323" rx="88" ry="13" fill={isTwilight ? '#364E5C' : '#6A949A'} opacity="0.82" />
        <ellipse className="anim-ripple" cx="366" cy="323" rx="54" ry="7" stroke="#FFFDF9" strokeWidth="1.1" opacity="0.65" />

        {/* Carved Central Stone Column & Upper Sculpted Bowl */}
        <rect x="351" y="254" width="30" height="68" rx="4" fill={stuccoShade} stroke="#786659" strokeWidth="1.3" />
        <path
          d="M312 246 Q366 262 420 246 L412 234 H320 Z"
          fill={stuccoLight}
          stroke="#786659"
          strokeWidth="1.4"
        />
        {/* Carved top finial */}
        <rect x="356" y="216" width="20" height="18" rx="4" fill={stuccoShade} stroke="#786659" strokeWidth="1.2" />
        {/* Delicate water streams falling strictly FROM upper bowl INTO basin water */}
        <path d="M326 248 Q316 284 318 322" stroke="#EDF8F8" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.86" />
        <path d="M406 248 Q416 284 414 322" stroke="#EDF8F8" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.86" />

        {/* 3 Grounded Flower Planter Pots seated firmly ON the stone plinth (just like IMG_2986 & IMG_2987!) */}
        {/* Left olive-green pot with magenta flowers */}
        <g>
          <ellipse cx="256" cy="360" rx="18" ry="4.5" fill="#2A201A" opacity="0.24" />
          <path d="M240 334 H272 L267 360 H245 Z" fill="#6E7C52" stroke="#4D5938" strokeWidth="1.2" />
          <circle cx="256" cy="326" r="12" fill={ivyMid} />
          <circle cx="250" cy="322" r="4" fill="#D94578" />
          <circle cx="261" cy="320" r="3.8" fill="#E96D95" />
          <circle cx="256" cy="328" r="3.2" fill="#FFF7EB" />
        </g>

        {/* Front-center terracotta pot with lush white & orange courtyard blooms */}
        <g>
          <ellipse cx="366" cy="382" rx="22" ry="5" fill="#2A201A" opacity="0.26" />
          <path d="M346 352 H386 L380 382 H352 Z" fill="#8C563C" stroke="#5E3826" strokeWidth="1.2" />
          <circle cx="366" cy="342" r="15" fill={ivyMid} />
          <circle cx="357" cy="338" r="9" fill={ivyLight} />
          <circle cx="375" cy="339" r="9" fill={ivyLight} />
          <circle cx="361" cy="334" r="3.6" fill="#FFFDF8" />
          <circle cx="371" cy="336" r="3.6" fill="#FFFDF8" />
          <circle cx="366" cy="342" r="3.6" fill="#F08A4B" />
        </g>

        {/* Right glazed pot with bright garden greenery */}
        <g>
          <ellipse cx="474" cy="360" rx="18" ry="4.5" fill="#2A201A" opacity="0.24" />
          <path d="M458 334 H490 L485 360 H463 Z" fill="#7D8C5B" stroke="#53613B" strokeWidth="1.2" />
          <circle cx="474" cy="326" r="12" fill={ivyMid} />
          <circle cx="470" cy="321" r="3.8" fill="#E87D4B" />
          <circle cx="479" cy="323" r="3.5" fill="#DF4C7A" />
        </g>
      </g>

      {/* Subtle Bottom Blend Seam into Courtyard Floor Canvas */}
      {!tall && <rect x="0" y="406" width="900" height="14" fill={fadeColor} opacity="0.96" />}
    </svg>
  );
}

/**
 * Scene 0: Full-bleed Sealed Gate Art
 * Shows the exact grounded Tlaquepaque 3-arch ivy courtyard & Sedona red rocks behind
 * framed by parting Arizona Sycamore greenery on the left & right edges.
 */
export function GateTlaquepaqueArt() {
  return (
    <div className="gate-scene-art" aria-hidden="true">
      {/* Main Grounded Sedona × Tlaquepaque Courtyard Scene */}
      <div className="gate-art-layer gate-art-arch" style={{ inset: 0 }}>
        <TlaquepaqueCourtyardArtwork
          mode="day"
          tall
          className="gate-full-svg"
        />
      </div>

      {/* Parting Lush Sycamore Canopy Framing Left & Right (opens cleanly on invite unlock!) */}
      <svg
        className="gate-art-layer gate-art-green-l"
        viewBox="0 0 420 900"
        preserveAspectRatio="xMinYMid slice"
        fill="none"
      >
        <path
          d="M-20 0 H290 C230 96, 184 180, 120 264 C72 328, 52 406, 44 504 C36 600, 78 692, 118 790 L164 900 H-20 Z"
          fill="#2D4E2C"
          opacity="0.92"
        />
        <path
          d="M-20 90 C78 134, 134 202, 174 288 C108 336, 68 416, 74 512 C82 604, 120 688, 158 762 L-20 842 Z"
          fill="#446E40"
          opacity="0.88"
        />
        <path
          d="M-20 180 C48 214, 90 272, 116 340 C72 384, 48 452, 56 534 L-20 620 Z"
          fill="#5E8C53"
          opacity="0.72"
        />
      </svg>

      <svg
        className="gate-art-layer gate-art-green-r"
        viewBox="0 0 420 900"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <path
          d="M440 0 H130 C190 96, 236 180, 300 264 C348 328, 368 406, 376 504 C384 600, 342 692, 302 790 L256 900 H440 Z"
          fill="#2D4E2C"
          opacity="0.92"
        />
        <path
          d="M440 90 C342 134, 286 202, 246 288 C312 336, 352 416, 346 512 C338 604, 300 688, 262 762 L440 842 Z"
          fill="#446E40"
          opacity="0.88"
        />
        <path
          d="M440 180 C372 214, 330 272, 304 340 C348 384, 372 452, 364 534 L440 620 Z"
          fill="#5E8C53"
          opacity="0.72"
        />
      </svg>

      <div className="gate-art-veil" />
    </div>
  );
}

/**
 * Integrated Grounded Architectural Dioramas for Guided Scenes 1–4.
 * Pure Sedona × Tlaquepaque — zero Asian lanterns or floating elements.
 */
export function SceneDiorama({ sceneId }) {
  if (sceneId === 'archway') {
    // Scene 1: Sunlit Golden-Hour Tlaquepaque 3-Arch Ivy Courtyard & Fountain + Sedona Red Rocks
    return <TlaquepaqueCourtyardArtwork mode="day" fadeColor="#F8EEE0" />;
  }

  if (sceneId === 'patio') {
    // Scene 2: Grounded View of Tlaquepaque Arched Stucco Walkway, Potted Greenery, Stone Stairs & Sedona Red Rock Canyons
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 360" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-p2" x1="0" y1="0" x2="0" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8E4EB" />
            <stop offset="56%" stopColor="#F1DAC2" />
            <stop offset="100%" stopColor="#E6B894" />
          </linearGradient>
        </defs>
        <rect width="900" height="360" fill="url(#sky-p2)" />
        <circle cx="450" cy="96" r="46" fill="#E3976B" opacity="0.45" />

        {/* Sedona Red Rock Spires & Mesas directly behind the courtyard */}
        <path d="M0 198 L134 128 L236 136 L334 74 L412 104 L492 64 L578 100 L674 72 L784 128 L900 112 V260 H0 Z" fill="#B55036" />
        <path d="M492 64 L578 100 L554 205 L440 205 Z" fill="#86331F" opacity="0.38" />
        {/* Lush Oak Creek sycamore canopy */}
        <path d="M0 194 C150 144, 310 156, 450 182 C590 154, 750 142, 900 186 V270 H0 Z" fill="#466F41" />

        {/* Continuous Cobblestone Floor (grounds all walls, columns, stairs & pots!) */}
        <rect x="0" y="256" width="900" height="104" fill="#B5ACA4" />
        <g stroke="#8E857D" strokeWidth="1" opacity="0.4">
          <line x1="0" y1="278" x2="900" y2="278" />
          <line x1="0" y1="302" x2="900" y2="302" />
          <line x1="0" y1="328" x2="900" y2="328" />
        </g>

        {/* Left & Right Stucco Courtyard Colonnades with Clay-Tile Roofs & Climbing Ivy */}
        <path d="M0 296 V134 H296 V260 L0 296 Z" fill="#EFE3D4" stroke="#C5B29E" strokeWidth="1.4" />
        <path d="M-8 138 L148 104 L304 138 Z" fill="#B45138" />
        <path d="M138 262 V196 C138 170, 200 170, 200 196 V262 Z" fill="#6D574B" opacity="0.52" stroke="#C5B29E" strokeWidth="2" />
        <path d="M214 262 V204 C214 182, 268 182, 268 204 V262 Z" fill="#6D574B" opacity="0.45" stroke="#C5B29E" strokeWidth="2" />
        {/* Climbing ivy hugging the stucco colonnade */}
        <path d="M126 138 H296 V176 C248 184, 180 182, 126 168 Z" fill="#3A6D36" />

        <path d="M604 260 V134 H900 V296 L604 260 Z" fill="#EFE3D4" stroke="#C5B29E" strokeWidth="1.4" />
        <path d="M596 138 L752 104 L908 138 Z" fill="#B45138" />
        <path d="M632 262 V204 C632 182, 686 182, 686 204 V262 Z" fill="#6D574B" opacity="0.45" stroke="#C5B29E" strokeWidth="2" />
        <path d="M700 262 V196 C700 170, 762 170, 762 196 V262 Z" fill="#6D574B" opacity="0.52" stroke="#C5B29E" strokeWidth="2" />
        <path d="M604 138 H774 V168 C720 182, 652 184, 604 176 Z" fill="#3A6D36" />

        {/* Low Stucco Garden Wall connecting left & right colonnades */}
        <rect x="296" y="218" width="308" height="42" fill="#F3E8DA" stroke="#C5B29E" strokeWidth="1.3" />
        <rect x="292" y="212" width="316" height="7" rx="2" fill="#B45138" />

        {/* Grounded Terracotta Shrub Planters seated squarely on cobblestone y=268 */}
        {[246, 336, 564, 654].map((px) => (
          <g key={px}>
            <ellipse cx={px} cy="272" rx="20" ry="4.5" fill="#2A201A" opacity="0.22" />
            <path d={`M${px - 16} 248 H${px + 16} L${px + 12} 272 H${px - 12} Z`} fill="#B96548" stroke="#853D27" strokeWidth="1.1" />
            <circle cx={px} cy="238" r="16" fill="#3A6D36" />
            <circle cx={px - 5} cy="233" r="10" fill="#558C4A" />
            <circle cx={px + 6} cy="234" r="3.5" fill="#DF567C" />
          </g>
        ))}

        {/* Mathematically anchored bistro string lights */}
        <BistroString x0={244} y0={144} cx={450} cy={186} x2={656} y2={144} count={7} glow={false} />

        <rect x="0" y="346" width="900" height="14" fill="#F8EEE0" />
      </svg>
    );
  }

  if (sceneId === 'paseo') {
    // Scene 3: Golden Sedona Sunset Courtyard (Exact grounded 3-arch ivy courtyard & fountain bathed in sunset warmth!)
    return <TlaquepaqueCourtyardArtwork mode="sunset" fadeColor="#F8EEE0" />;
  }

  // Scene 4: Romantic Starry Twilight Tlaquepaque Courtyard Under Clear Bistro String Lights
  return <TlaquepaqueCourtyardArtwork mode="twilight" fadeColor="#2A1B27" />;
}
