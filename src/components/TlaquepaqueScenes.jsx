import React from 'react';

/**
 * Authentic, handcrafted 2D flat-print vector illustrations of
 * Tlaquepaque Arts & Shopping Village (whitewashed ivy-draped stucco buildings,
 * stepped Campanario bell tower, Patio de las Campañas twin staircases & arch,
 * massive pale-barked Arizona Sycamore trees, Patio del Norte tiled fountain,
 * Tlaquepaque Chapel, and balcony-lined Calle Independencia)
 * with Sedona's glowing Red Rock cliffs & spires rising in the background.
 */

export function GateTlaquepaqueArt() {
  return (
    <div className="gate-scene-art" aria-hidden="true">
      {/* BACK LAYER: Sedona Red Rock Canyons (Cathedral Rock & Schnebly Hill Cliffs) */}
      <svg
        className="gate-art-layer gate-art-sedona"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4E7D8" />
            <stop offset="38%" stopColor="#F2D7BC" />
            <stop offset="70%" stopColor="#E6B38E" />
            <stop offset="100%" stopColor="#C98A68" />
          </linearGradient>
        </defs>
        <rect width="900" height="900" fill="url(#gate-sky)" />
        {/* Warm Sedona desert sun */}
        <circle cx="450" cy="272" r="118" fill="#EBA374" opacity="0.34" />
        <circle cx="450" cy="272" r="64" fill="#D97448" opacity="0.62" />

        {/* Distant red rock mesa plateau */}
        <path
          d="M0 445 L88 345 L178 352 L248 288 L314 294 L378 338 L475 330 L558 268 L644 276 L732 340 L832 320 L900 332 V900 H0 Z"
          fill="#D48866"
          opacity="0.64"
        />

        {/* Iconic Sedona Cathedral Rock & Red Rock Spires towering behind Tlaquepaque */}
        <path
          d="M170 540 L256 404 L284 312 L318 296 L342 324 L370 252 L408 248 L434 304 L462 340 L492 268 L532 260 L562 302 L596 250 L634 256 L666 334 L718 408 L785 540 Z"
          fill="#B64E35"
        />
        {/* Sculpted horizontal sandstone cliff strata & canyon shadows */}
        <path
          d="M370 252 L408 248 L434 304 L414 540 L330 540 L342 324 Z"
          fill="#8E3521"
          opacity="0.44"
        />
        <path
          d="M532 260 L562 302 L596 250 L634 256 L666 334 L718 408 L785 540 L525 540 Z"
          fill="#8E3521"
          opacity="0.34"
        />
        <line x1="278" y1="364" x2="430" y2="364" stroke="#E59A73" strokeWidth="1.6" opacity="0.45" />
        <line x1="485" y1="348" x2="662" y2="348" stroke="#E59A73" strokeWidth="1.6" opacity="0.45" />

        {/* Lush Oak Creek treeline behind Tlaquepaque walls */}
        <path
          d="M0 535 Q180 495 360 526 Q560 555 740 508 Q830 492 900 515 V900 H0 Z"
          fill="#3E5C3E"
        />
        <path
          d="M0 572 Q220 538 450 568 Q680 594 900 554 V900 H0 Z"
          fill="#4F704B"
        />
      </svg>

      {/* MID LAYER: Authentic Tlaquepaque Whitewashed Stucco Village, Campanario Bell Tower, Twin Staircases & Ivy-Draped Archway */}
      <svg
        className="gate-art-layer gate-art-arch"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Warm Cobblestone Courtyard Entrance */}
        <path d="M250 900 L344 636 H556 L650 900 Z" fill="#C7AD92" />
        <path d="M298 900 L372 636 H528 L602 900 Z" fill="#D9C3AA" opacity="0.72" />
        <g stroke="#8E7259" strokeWidth="1" opacity="0.42">
          <line x1="336" y1="684" x2="564" y2="684" />
          <line x1="316" y1="740" x2="584" y2="740" />
          <line x1="292" y1="802" x2="608" y2="802" />
          <line x1="268" y1="864" x2="632" y2="864" />
        </g>

        {/* LEFT TWO-STORY WHITEWASHED STUCCO BUILDING */}
        <path d="M0 900 V356 H326 V900 Z" fill="#F5EFE4" stroke="#B59B82" strokeWidth="1.4" />
        {/* Warm Stucco Wall Shadow */}
        <rect x="296" y="356" width="30" height="544" fill="#E3D5C2" opacity="0.65" />
        {/* Terracotta Barrel-Tile Roof Eaves Left */}
        <path d="M-12 362 L162 308 L334 362 Z" fill="#B6553C" />
        <path d="M-12 362 H334" stroke="#853320" strokeWidth="3.5" />
        {/* Barrel-tile scallop ridge */}
        <path d="M0 362 Q16 372 32 362 Q48 372 64 362 Q80 372 96 362 Q112 372 128 362 Q144 372 160 362 Q176 372 192 362 Q208 372 224 362 Q240 372 256 362 Q272 372 288 362 Q304 372 320 362" fill="#9E422C" />

        {/* ICONIC TLAQUEPAQUE STEPPED CAMPANARIO BELL TOWER (Left-Center, visible on mobile & desktop!) */}
        <path
          d="M236 330 V244 H252 V214 C252 190, 308 190, 308 214 V244 H324 V330 Z"
          fill="#F9F4EB"
          stroke="#B59B82"
          strokeWidth="1.5"
        />
        {/* Terracotta roof trim on bell tower */}
        <path d="M230 246 H252 M308 246 H330" stroke="#B6553C" strokeWidth="4" strokeLinecap="round" />
        <path d="M248 212 C258 186, 302 186, 312 212" stroke="#B6553C" strokeWidth="4" fill="none" />
        {/* Wrought-iron bell tower finial */}
        <path d="M280 170 V192 M272 178 H288" stroke="#3B2E2A" strokeWidth="2.2" strokeLinecap="round" />
        {/* Central Bell Arch Opening + Hanging Bronze Bell */}
        <path d="M266 286 V236 C266 218, 294 218, 294 236 V286 Z" fill="#E8CFB6" stroke="#9B4E38" strokeWidth="1.4" />
        <path d="M273 256 Q280 242 287 256 L290 268 H270 Z" fill="#8C6239" />
        <circle cx="280" cy="270" r="2.5" fill="#5A3C1E" />

        {/* Carved Dark-Wood Arched Doorway & Wrought-Iron Window Left */}
        <path d="M254 504 V438 C254 416, 304 416, 304 438 V504 Z" fill="#6B3F28" stroke="#472818" strokeWidth="1.5" />
        <line x1="279" y1="422" x2="279" y2="504" stroke="#472818" strokeWidth="1.5" />
        {/* Wrought-iron balcony railing */}
        <rect x="246" y="492" width="66" height="22" stroke="#2D2624" strokeWidth="1.6" fill="none" />
        <line x1="259" y1="492" x2="259" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="272" y1="492" x2="272" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="286" y1="492" x2="286" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="299" y1="492" x2="299" y2="514" stroke="#2D2624" strokeWidth="1.3" />

        {/* RIGHT TWO-STORY WHITEWASHED STUCCO BUILDING */}
        <path d="M574 900 V356 H900 V900 Z" fill="#F5EFE4" stroke="#B59B82" strokeWidth="1.4" />
        <rect x="574" y="356" width="30" height="544" fill="#E3D5C2" opacity="0.65" />
        {/* Terracotta Barrel-Tile Roof Eaves Right */}
        <path d="M566 362 L738 308 L912 362 Z" fill="#B6553C" />
        <path d="M566 362 H912" stroke="#853320" strokeWidth="3.5" />
        <path d="M580 362 Q596 372 612 362 Q628 372 644 362 Q660 372 676 362 Q692 372 708 362 Q724 372 740 362 Q756 372 772 362 Q788 372 804 362 Q820 372 836 362 Q852 372 868 362 Q884 372 900 362" fill="#9E422C" />

        {/* Second-Floor Wrought-Iron Balcony & Carved Wood Doors Right */}
        <path d="M596 504 V438 C596 416, 646 416, 646 438 V504 Z" fill="#6B3F28" stroke="#472818" strokeWidth="1.5" />
        <line x1="621" y1="422" x2="621" y2="504" stroke="#472818" strokeWidth="1.5" />
        <rect x="588" y="492" width="66" height="22" stroke="#2D2624" strokeWidth="1.6" fill="none" />
        <line x1="601" y1="492" x2="601" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="614" y1="492" x2="614" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="628" y1="492" x2="628" y2="514" stroke="#2D2624" strokeWidth="1.3" />
        <line x1="641" y1="492" x2="641" y2="514" stroke="#2D2624" strokeWidth="1.3" />

        {/* ICONIC TLAQUEPAQUE IVY-DRAPED WHITEWASHED STUCCO ARCH BRIDGE */}
        <path
          d="M326 900 V474 C326 346, 574 346, 574 474 V900 H592 V344 H308 V900 Z"
          fill="#FAF6EE"
        />
        {/* Terracotta Clay-Tile Cap across the Arch Bridge */}
        <rect x="304" y="336" width="292" height="10" rx="2" fill="#B6553C" />
        <path d="M328 900 V476 C328 352, 572 352, 572 476 V900" stroke="#B59B82" strokeWidth="2.4" fill="none" />

        {/* LUSH CLIMBING GREEN IVY & VINES CASCADING OVER THE WHITE STUCCO ARCHWAY (Signature Tlaquepaque!) */}
        <g fill="#3E633D" opacity="0.95">
          <path d="M294 346 C318 378, 356 382, 388 366 C418 352, 434 368, 450 374 C468 366, 486 352, 514 366 C546 382, 584 378, 606 346 Z" />
          <path d="M306 364 C324 416, 314 472, 330 528 C306 500, 294 446, 296 384 Z" />
          <path d="M594 364 C576 416, 586 472, 570 528 C594 500, 606 446, 604 384 Z" />
        </g>
        <g fill="#5B8254" opacity="0.9">
          <ellipse cx="332" cy="382" rx="18" ry="10" transform="rotate(-18 332 382)" />
          <ellipse cx="366" cy="368" rx="16" ry="9" transform="rotate(14 366 368)" />
          <ellipse cx="534" cy="368" rx="16" ry="9" transform="rotate(-14 534 368)" />
          <ellipse cx="568" cy="382" rx="18" ry="10" transform="rotate(18 568 382)" />
          <ellipse cx="316" cy="436" rx="14" ry="8" transform="rotate(-32 316 436)" />
          <ellipse cx="584" cy="436" rx="14" ry="8" transform="rotate(32 584 436)" />
        </g>
        {/* Warm Bougainvillea / Courtyard Flower Accents in the Ivy */}
        <circle cx="348" cy="376" r="5.5" fill="#D95D4E" />
        <circle cx="552" cy="376" r="5.5" fill="#D95D4E" />
        <circle cx="314" cy="458" r="5" fill="#E38A62" />
        <circle cx="586" cy="458" r="5" fill="#E38A62" />

        {/* Hanging Black Wrought-Iron & Warm Vietnamese/Taiwanese Lanterns inside Arch */}
        <g className="anim-lantern-a">
          <line x1="392" y1="382" x2="392" y2="412" stroke="#2D2624" strokeWidth="1.5" />
          <ellipse cx="392" cy="425" rx="12" ry="11" fill="#C94836" />
          <rect x="387" y="436" width="10" height="3" fill="#C59B4E" />
        </g>
        <g className="anim-lantern-b">
          <line x1="508" y1="382" x2="508" y2="412" stroke="#2D2624" strokeWidth="1.5" />
          <ellipse cx="508" cy="425" rx="12" ry="11" fill="#C94836" />
          <rect x="503" y="436" width="10" height="3" fill="#C59B4E" />
        </g>

        {/* Twin Curved Stone Stairway Hints & Terracotta Flower Pots flanking the Arch */}
        <path d="M274 636 H330 V654 H266 Z" fill="#DFCBB5" stroke="#A68B72" strokeWidth="1.1" />
        <path d="M266 654 H330 V674 H256 Z" fill="#D5BE9F" stroke="#A68B72" strokeWidth="1.1" />
        <path d="M570 636 H626 L634 654 H570 Z" fill="#DFCBB5" stroke="#A68B72" strokeWidth="1.1" />
        <path d="M570 654 H634 L644 674 H570 Z" fill="#D5BE9F" stroke="#A68B72" strokeWidth="1.1" />
        {/* Lush potted courtyard ferns & clay pots */}
        <path d="M302 612 H326 L322 636 H306 Z" fill="#B6553C" />
        <circle cx="314" cy="604" r="14" fill="#466B44" />
        <circle cx="305" cy="598" r="10" fill="#638A5C" />
        <path d="M574 612 H598 L594 636 H578 Z" fill="#B6553C" />
        <circle cx="586" cy="604" r="14" fill="#466B44" />
        <circle cx="595" cy="598" r="10" fill="#638A5C" />
      </svg>

      {/* FOREGROUND LAYER: Massive Pale-Barked Arizona Sycamore Canopy & Hanging Courtyard Vines (Parts Open!) */}
      <svg
        className="gate-art-layer gate-art-green-l"
        viewBox="0 0 460 900"
        preserveAspectRatio="xMinYMid slice"
        fill="none"
      >
        {/* Characteristic pale mottled Arizona Sycamore trunk & arching limb */}
        <path
          d="M-10 900 C36 740, 42 540, 18 360 C8 280, 68 175, 178 96 L154 68 C48 148, -16 248, -20 360 Z"
          fill="#D9CEBE"
          stroke="#9B8D7A"
          strokeWidth="1.5"
        />
        <path
          d="M-20 0 H335 C270 95, 224 180, 152 252 C96 312, 74 388, 62 486 C52 578, 96 668, 138 770 L205 900 H-20 Z"
          fill="#355534"
          opacity="0.93"
        />
        <path
          d="M-20 84 C88 128, 152 196, 198 280 C128 326, 82 404, 88 500 C96 592, 138 672, 182 746 L-20 822 Z"
          fill="#4F754B"
          opacity="0.9"
        />
        {/* Sun-dappled sycamore leaf clusters */}
        <g fill="#6D9464" opacity="0.88">
          <ellipse cx="195" cy="128" rx="40" ry="18" transform="rotate(-22 195 128)" />
          <ellipse cx="242" cy="182" rx="36" ry="16" transform="rotate(14 242 182)" />
          <ellipse cx="142" cy="260" rx="40" ry="18" transform="rotate(-16 142 260)" />
          <ellipse cx="106" cy="390" rx="36" ry="16" transform="rotate(20 106 390)" />
          <ellipse cx="124" cy="634" rx="40" ry="18" transform="rotate(-14 124 634)" />
          <ellipse cx="164" cy="738" rx="38" ry="16" transform="rotate(16 164 738)" />
        </g>
        <circle cx="218" cy="166" r="8" fill="#DF855D" />
        <circle cx="160" cy="242" r="7" fill="#C94836" />
        <path d="M242 32 Q226 118 248 214 Q260 278 236 346" stroke="#2B442A" strokeWidth="2" />
      </svg>

      <svg
        className="gate-art-layer gate-art-green-r"
        viewBox="0 0 460 900"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <path
          d="M470 900 C424 740, 418 540, 442 360 C452 280, 392 175, 282 96 L306 68 C412 148, 476 248, 480 360 Z"
          fill="#D9CEBE"
          stroke="#9B8D7A"
          strokeWidth="1.5"
        />
        <path
          d="M480 0 H125 C190 95, 236 180, 308 252 C364 312, 386 388, 398 486 C408 578, 364 668, 322 770 L255 900 H480 Z"
          fill="#355534"
          opacity="0.93"
        />
        <path
          d="M480 84 C372 128, 308 196, 262 280 C332 326, 378 404, 372 500 C364 592, 322 672, 278 746 L480 822 Z"
          fill="#4F754B"
          opacity="0.9"
        />
        <g fill="#6D9464" opacity="0.88">
          <ellipse cx="265" cy="128" rx="40" ry="18" transform="rotate(22 265 128)" />
          <ellipse cx="218" cy="182" rx="36" ry="16" transform="rotate(-14 218 182)" />
          <ellipse cx="318" cy="260" rx="40" ry="18" transform="rotate(16 318 260)" />
          <ellipse cx="354" cy="390" rx="36" ry="16" transform="rotate(-20 354 390)" />
          <ellipse cx="336" cy="634" rx="40" ry="18" transform="rotate(14 336 634)" />
          <ellipse cx="296" cy="738" rx="38" ry="16" transform="rotate(-16 296 738)" />
        </g>
        <circle cx="242" cy="166" r="8" fill="#DF855D" />
        <circle cx="300" cy="242" r="7" fill="#C94836" />
        <path d="M218 32 Q234 118 212 214 Q200 278 224 346" stroke="#2B442A" strokeWidth="2" />
      </svg>

      <div className="gate-art-veil" />
    </div>
  );
}

/**
 * Integrated Architectural Diorama Headers for Scenes 1–4.
 * Each depicts a real landmark of Tlaquepaque Arts & Shopping Village
 * (whitewashed ivy-draped stucco buildings, sycamore canopies, bell tower, fountain, chapel,
 * balcony-lined Calle Independencia) with Sedona's iconic red rocks rising right behind.
 */
export function SceneDiorama({ sceneId }) {
  if (sceneId === 'archway') {
    // SCENE 1: Patio de las Campañas — Iconic Ivy-Covered Archway, Twin Curved Staircases, Stepped Campanario Bell Tower & Sycamore Canopy with Sedona Red Rocks Behind
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 350" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-s1" x1="0" y1="0" x2="0" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5E7D6" />
            <stop offset="52%" stopColor="#EED0B4" />
            <stop offset="100%" stopColor="#E3AE89" />
          </linearGradient>
        </defs>
        <rect width="900" height="350" fill="url(#sky-s1)" />
        <circle className="anim-sun-glow" cx="450" cy="128" r="82" fill="#EBA374" opacity="0.34" />
        <circle cx="450" cy="128" r="46" fill="#D87349" opacity="0.62" />

        {/* Sedona Red Rock Canyons rising clearly behind Tlaquepaque rooflines */}
        <path d="M0 245 L110 174 L214 182 L302 126 L388 152 L498 144 L596 112 L710 156 L824 134 L900 144 V350 H0 Z" fill="#D58A68" opacity="0.62" />
        <path d="M196 286 L284 186 L316 132 L348 122 L372 146 L400 94 L438 92 L462 138 L490 164 L520 110 L558 106 L586 144 L622 108 L654 118 L688 182 L746 286 Z" fill="#B54E35" />
        <path d="M400 94 L438 92 L462 138 L438 286 L354 286 L372 146 Z" fill="#85301D" opacity="0.42" />
        <path d="M558 106 L586 144 L622 108 L654 118 L688 182 L746 286 L544 286 Z" fill="#85301D" opacity="0.32" />
        {/* Lush Oak Creek sycamore forest line behind buildings */}
        <path d="M0 248 Q220 218 450 242 Q680 264 900 228 V350 H0 Z" fill="#3E5D3D" />

        {/* LEFT WHITEWASHED STUCCO BUILDING + STEPPED CAMPANARIO BELL TOWER */}
        <path d="M0 350 V184 H292 V350 Z" fill="#F5EFE4" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M-12 188 L142 148 L298 188 Z" fill="#B6553C" />
        <path d="M-12 188 H298" stroke="#853320" strokeWidth="3" />
        {/* Stepped Mexican Colonial Bell Tower (Campanario) */}
        <path d="M192 164 V108 H206 V86 C206 68, 252 68, 252 86 V108 H266 V164 Z" fill="#FAF5EC" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M229 52 V70 M222 59 H236" stroke="#3B2E2A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M218 140 V102 C218 88, 240 88, 240 102 V140 Z" fill="#E8CFB6" stroke="#9B4E38" strokeWidth="1.3" />
        <path d="M223 118 Q229 106 235 118 L237 127 H221 Z" fill="#8C6239" />

        {/* RIGHT WHITEWASHED STUCCO BUILDING + WROUGHT-IRON BALCONY */}
        <path d="M608 350 V184 H900 V350 Z" fill="#F5EFE4" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M602 188 L758 148 L912 188 Z" fill="#B6553C" />
        <path d="M602 188 H912" stroke="#853320" strokeWidth="3" />
        <path d="M636 286 V232 C636 212, 686 212, 686 232 V286 Z" fill="#6B3F28" stroke="#472818" strokeWidth="1.4" />
        <rect x="628" y="274" width="66" height="20" stroke="#2D2624" strokeWidth="1.5" fill="none" />
        <line x1="644" y1="274" x2="644" y2="294" stroke="#2D2624" strokeWidth="1.2" />
        <line x1="661" y1="274" x2="661" y2="294" stroke="#2D2624" strokeWidth="1.2" />
        <line x1="678" y1="274" x2="678" y2="294" stroke="#2D2624" strokeWidth="1.2" />

        {/* PATIO DE LAS CAMPAÑAS CENTRAL IVY-DRAPED ARCH BRIDGE & TWIN STAIRCASES */}
        <path d="M306 350 V260 C306 168, 594 168, 594 260 V350 H614 V178 H286 V350 Z" fill="#FAF6EE" />
        <rect x="282" y="170" width="336" height="9" rx="2" fill="#B6553C" />
        <path d="M308 350 V262 C308 174, 592 174, 592 262 V350" stroke="#B59B82" strokeWidth="2.2" fill="none" />

        {/* Twin Curved Stone Staircases climbing the arch walls */}
        <path d="M180 332 L292 264 V350 H180 Z" fill="#EBE1D2" stroke="#B59B82" strokeWidth="1.2" />
        <path d="M182 322 L292 254" stroke="#2D2624" strokeWidth="1.8" />
        <path d="M720 332 L608 264 V350 H720 Z" fill="#EBE1D2" stroke="#B59B82" strokeWidth="1.2" />
        <path d="M718 322 L608 254" stroke="#2D2624" strokeWidth="1.8" />

        {/* Lush Climbing Green Ivy Cascading Over the Stucco Arch */}
        <g fill="#3E633D">
          <path d="M276 178 C306 210, 348 214, 384 196 C416 180, 434 196, 450 202 C466 196, 484 180, 516 196 C552 214, 594 210, 624 178 Z" />
          <path d="M286 196 C306 244, 294 294, 310 332 C284 306, 274 260, 278 212 Z" />
          <path d="M614 196 C594 244, 606 294, 590 332 C616 306, 626 260, 622 212 Z" />
        </g>
        <g fill="#5F8657">
          <ellipse cx="328" cy="204" rx="18" ry="9" transform="rotate(-16 328 204)" />
          <ellipse cx="572" cy="204" rx="18" ry="9" transform="rotate(16 572 204)" />
          <circle cx="348" cy="202" r="5" fill="#D95D4E" />
          <circle cx="552" cy="202" r="5" fill="#D95D4E" />
        </g>

        {/* Hanging Red & Gold Wedding Silk Lanterns */}
        <g className="anim-lantern-a">
          <line x1="380" y1="200" x2="380" y2="224" stroke="#2D2624" strokeWidth="1.3" />
          <ellipse cx="380" cy="236" rx="11" ry="10" fill="#C94836" />
          <rect x="375" y="246" width="10" height="3" fill="#C59B4E" />
        </g>
        <g className="anim-lantern-b">
          <line x1="520" y1="200" x2="520" y2="224" stroke="#2D2624" strokeWidth="1.3" />
          <ellipse cx="520" cy="236" rx="11" ry="10" fill="#C94836" />
          <rect x="515" y="246" width="10" height="3" fill="#C59B4E" />
        </g>

        {/* Towering Pale-Barked Arizona Sycamore Canopies Framing Left & Right */}
        <path d="M0 340 C26 264, 34 194, 16 122 L38 118 C58 190, 52 264, 28 340 Z" fill="#D9CEBE" stroke="#9B8D7A" strokeWidth="1.2" />
        <path d="M900 340 C874 264, 866 194, 884 122 L862 118 C842 190, 848 264, 872 340 Z" fill="#D9CEBE" stroke="#9B8D7A" strokeWidth="1.2" />
        <path d="M0 0 H218 C176 58, 128 114, 72 158 C38 184, 16 226, 0 274 Z" fill="#375736" opacity="0.94" />
        <path d="M900 0 H682 C724 58, 772 114, 828 158 C862 184, 884 226, 900 274 Z" fill="#375736" opacity="0.94" />
        <ellipse cx="122" cy="86" rx="34" ry="16" fill="#5B8454" transform="rotate(-20 122 86)" />
        <ellipse cx="778" cy="86" rx="34" ry="16" fill="#5B8454" transform="rotate(20 778 86)" />

        {/* Seamless Cobblestone-to-Stucco Blend into Courtyard Canvas */}
        <path d="M0 332 Q450 310 900 332 V350 H0 Z" fill="#F8EEE0" />
      </svg>
    );
  }

  if (sceneId === 'patio') {
    // SCENE 2: Patio del Norte — Iconic Tiled Stone Courtyard Fountain, Whitewashed Stucco Colonnade, Giant Sycamores & Sedona Red Rocks Behind
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 330" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-s2" x1="0" y1="0" x2="0" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3DCC4" />
            <stop offset="58%" stopColor="#E9BE9A" />
            <stop offset="100%" stopColor="#DCA27A" />
          </linearGradient>
        </defs>
        <rect width="900" height="330" fill="url(#sky-s2)" />
        <circle cx="450" cy="116" r="58" fill="#D9784E" opacity="0.52" />

        {/* Towering Sedona Red Rock Cliffs in the Background */}
        <path d="M0 226 L138 148 L234 156 L326 94 L404 124 L480 86 L566 118 L664 92 L772 148 L900 132 V330 H0 Z" fill="#B54F36" />
        <path d="M480 86 L566 118 L544 226 L428 226 Z" fill="#85301D" opacity="0.38" />
        <path d="M0 218 Q450 194 900 218 V330 H0 Z" fill="#3E5D3D" />

        {/* Left & Right Two-Story Whitewashed Stucco Colonnades with Clay-Tile Eaves & Ivy */}
        <path d="M0 330 V142 H268 V330 Z" fill="#F6F0E5" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M-12 146 L132 112 L276 146 Z" fill="#B6553C" />
        <path d="M116 330 V222 C116 190, 180 190, 180 222 V330 Z" fill="#6B3F28" opacity="0.22" stroke="#B59B82" strokeWidth="1.5" />
        <path d="M196 330 V232 C196 204, 248 204, 248 232 V330 Z" fill="#6B3F28" opacity="0.18" stroke="#B59B82" strokeWidth="1.4" />
        {/* Trailing ivy on left colonnade */}
        <path d="M112 146 C144 178, 198 180, 266 146 V178 C222 194, 152 192, 112 174 Z" fill="#446941" />

        <path d="M632 330 V142 H900 V330 Z" fill="#F6F0E5" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M624 146 L768 112 L912 146 Z" fill="#B6553C" />
        <path d="M720 330 V222 C720 190, 784 190, 784 222 V330 Z" fill="#6B3F28" opacity="0.22" stroke="#B59B82" strokeWidth="1.5" />
        <path d="M652 330 V232 C652 204, 704 204, 704 232 V330 Z" fill="#6B3F28" opacity="0.18" stroke="#B59B82" strokeWidth="1.4" />
        <path d="M634 146 C678 180, 742 178, 788 146 V174 C746 192, 678 194, 634 178 Z" fill="#446941" />

        {/* Low Whitewashed Courtyard Wall & Talavera Tile Coping */}
        <rect x="268" y="226" width="364" height="44" fill="#FAF5EC" stroke="#B59B82" strokeWidth="1.3" />
        <rect x="264" y="220" width="372" height="8" rx="2" fill="#B6553C" />
        <path d="M0 264 H900 V330 H0 Z" fill="#F8EEE0" />

        {/* Lush Potted Flowers & Agaves flanking Patio del Norte */}
        <path d="M286 220 H314 L310 242 H290 Z" fill="#B6553C" />
        <circle cx="300" cy="210" r="14" fill="#446941" />
        <circle cx="294" cy="204" r="5" fill="#DF5F50" />
        <circle cx="308" cy="206" r="4.5" fill="#F09A6A" />

        <path d="M586 220 H614 L610 242 H590 Z" fill="#B6553C" />
        <circle cx="600" cy="210" r="14" fill="#446941" />
        <circle cx="594" cy="204" r="5" fill="#DF5F50" />
        <circle cx="608" cy="206" r="4.5" fill="#F09A6A" />

        {/* Iconic Patio del Norte 3-Tier Carved Stone & Talavera Tiled Fountain */}
        <g>
          <ellipse cx="450" cy="292" rx="116" ry="22" fill="#E9DAC7" stroke="#A64B35" strokeWidth="1.6" />
          <ellipse cx="450" cy="286" rx="100" ry="15" fill="#8DBAB7" opacity="0.78" />
          <ellipse className="anim-ripple" cx="450" cy="286" rx="64" ry="9" stroke="#FFFDF9" strokeWidth="1.3" />
          <path d="M434 286 V250 H466 V286 Z" fill="#E0CEB7" stroke="#A64B35" strokeWidth="1.3" />
          <path d="M394 250 Q450 266 506 250 L496 238 H404 Z" fill="#EFE2D0" stroke="#A64B35" strokeWidth="1.4" />
          <path d="M441 238 V210 H459 V238 Z" fill="#E0CEB7" stroke="#A64B35" strokeWidth="1.2" />
          <path d="M426 210 Q450 222 474 210 L466 200 H434 Z" fill="#F6EBDC" stroke="#A64B35" strokeWidth="1.3" />
          <circle cx="450" cy="194" r="6.5" fill="#E9DAC7" stroke="#A64B35" strokeWidth="1.2" />
          <path d="M450 187 Q430 184 418 238" stroke="#EDF8F8" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M450 187 Q470 184 482 238" stroke="#EDF8F8" strokeWidth="1.8" strokeDasharray="4 4" />
        </g>

        {/* Overhead Courtyard String Lights & Spreading Sycamore Canopy */}
        <path d="M204 150 Q450 200 696 150" stroke="#4D3428" strokeWidth="1.2" opacity="0.62" />
        {[275, 333, 391, 450, 509, 567, 625].map((cx, i) => (
          <circle key={cx} cx={cx} cy={162 + Math.sin(((i + 1) / 8) * Math.PI) * 22} r="4.2" fill="#FFE6A8" />
        ))}
        <path d="M0 0 H188 C134 52, 92 98, 0 148 Z" fill="#375736" opacity="0.93" />
        <path d="M900 0 H712 C766 52, 808 98, 900 148 Z" fill="#375736" opacity="0.93" />
      </svg>
    );
  }

  if (sceneId === 'paseo') {
    // SCENE 3: Historic Tlaquepaque Chapel & Sunset Courtyard — Whitewashed Chapel Facade, Antique Doors, Climbing Ivy & Sedona Sunset Cliffs
    return (
      <svg className="scene-diorama-svg" viewBox="0 0 900 310" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sky-s3" x1="0" y1="0" x2="0" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C97D68" />
            <stop offset="50%" stopColor="#E09D78" />
            <stop offset="100%" stopColor="#F2C9A2" />
          </linearGradient>
        </defs>
        <rect width="900" height="310" fill="url(#sky-s3)" />
        <circle cx="450" cy="182" r="88" fill="#F9CC99" opacity="0.34" />
        <circle cx="450" cy="188" r="48" fill="#E88456" opacity="0.68" />

        {/* Sedona Sunset Red Rock Silhouette Behind Chapel */}
        <path d="M0 248 L128 168 L240 176 L334 114 L394 138 L448 104 L512 144 L586 102 L674 138 L784 176 L900 160 V310 H0 Z" fill="#8C3626" />
        <path d="M0 236 Q450 212 900 236 V310 H0 Z" fill="#354F35" />

        {/* HISTORIC TLAQUEPAQUE CHAPEL CENTERPIECE (Whitewashed Stucco, Stepped Bell Gable, Antique Wood Doors & Ivy!) */}
        <g>
          <path d="M352 296 V174 H548 V296 Z" fill="#FAF5EC" stroke="#B59B82" strokeWidth="1.5" />
          <path d="M342 178 L450 132 L558 178 Z" fill="#B6553C" />
          {/* Chapel Bell Espadaña Gable */}
          <path d="M424 148 V112 C424 94, 476 94, 476 112 V148 Z" fill="#FAF5EC" stroke="#B59B82" strokeWidth="1.4" />
          <path d="M450 78 V96 M443 85 H457" stroke="#3B2E2A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M439 140 V116 C439 106, 461 106, 461 116 V140 Z" fill="#E6C39E" stroke="#9B4E38" strokeWidth="1.2" />
          <path d="M445 126 Q450 116 455 126 L457 133 H443 Z" fill="#8C6239" />
          {/* Antique Hand-Carved Wooden Double Chapel Doors */}
          <path d="M412 296 V220 C412 194, 488 194, 488 220 V296 Z" fill="#6A3E26" stroke="#452616" strokeWidth="1.6" />
          <line x1="450" y1="200" x2="450" y2="296" stroke="#452616" strokeWidth="1.6" />
          {/* Stained-glass rose window above doors */}
          <circle cx="450" cy="176" r="10" fill="#E7A65C" stroke="#8C4128" strokeWidth="1.4" />
          {/* Lush climbing green ivy draping the Chapel walls */}
          <path d="M352 178 C374 204, 376 244, 362 288 H352 Z" fill="#3E633D" />
          <path d="M548 178 C526 204, 524 244, 538 288 H548 Z" fill="#3E633D" />
          <circle cx="366" cy="212" r="4.5" fill="#E0765B" />
          <circle cx="534" cy="212" r="4.5" fill="#E0765B" />
        </g>

        {/* Flanking Whitewashed Gallery Wings & Warm Sunset Bistro String Lights */}
        <path d="M0 310 V182 H242 V310 Z" fill="#F2E9DB" stroke="#A68B72" strokeWidth="1.4" />
        <path d="M-10 184 L120 152 L250 184 Z" fill="#A64730" />
        <path d="M658 310 V182 H900 V310 Z" fill="#F2E9DB" stroke="#A68B72" strokeWidth="1.4" />
        <path d="M650 184 L780 152 L910 184 Z" fill="#A64730" />

        <path d="M180 182 Q450 232 720 182" stroke="#4A2B20" strokeWidth="1.3" />
        {[246, 314, 382, 450, 518, 586, 654].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={200 + Math.sin(((i + 1) / 8) * Math.PI) * 18} r="12" fill="#FFE09C" opacity="0.25" />
            <circle cx={cx} cy={200 + Math.sin(((i + 1) / 8) * Math.PI) * 18} r="5" fill="#FFF2C6" />
          </g>
        ))}

        {/* Sycamore greenery corners */}
        <path d="M0 0 H150 C100 50, 62 96, 0 144 Z" fill="#335132" opacity="0.92" />
        <path d="M900 0 H750 C800 50, 838 96, 900 144 Z" fill="#335132" opacity="0.92" />

        <path d="M0 292 Q450 274 900 292 V310 H0 Z" fill="#F8EEE0" />
      </svg>
    );
  }

  // SCENE 4: Calle Independencia at Twilight — Balcony-Lined Whitewashed Street, Twinkling String Lights, Vietnamese/Taiwanese Silk Lanterns & Starry Sedona Red Rocks
  return (
    <svg className="scene-diorama-svg" viewBox="0 0 900 310" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sky-s4" x1="0" y1="0" x2="0" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F162A" />
          <stop offset="58%" stopColor="#432534" />
          <stop offset="100%" stopColor="#6E3839" />
        </linearGradient>
      </defs>
      <rect width="900" height="310" fill="url(#sky-s4)" />
      {/* Starry Sedona night sky */}
      <g fill="#FCE8C0" opacity="0.88">
        <circle cx="184" cy="48" r="1.8" />
        <circle cx="282" cy="72" r="2.2" />
        <circle cx="364" cy="38" r="1.6" />
        <circle cx="450" cy="52" r="2.4" />
        <circle cx="538" cy="36" r="1.6" />
        <circle cx="624" cy="68" r="2.1" />
        <circle cx="718" cy="44" r="1.8" />
      </g>
      {/* Night Silhouette of Sedona Cathedral Rock behind Calle Independencia */}
      <path d="M0 250 L145 174 L268 182 L352 122 L424 146 L494 112 L574 148 L676 122 L784 176 L900 160 V310 H0 Z" fill="#3B1F27" />
      <path d="M0 246 Q450 222 900 246 V310 H0 Z" fill="#213524" />

      {/* Two-Story Twilight Whitewashed Stucco Buildings lining Calle Independencia */}
      <path d="M0 310 V146 H266 V310 Z" fill="#5A4546" stroke="#8C594B" strokeWidth="1.4" />
      <path d="M-10 148 L132 118 L274 148 Z" fill="#7D3628" />
      {/* Warmly lit arched balcony windows */}
      <path d="M168 242 V192 C168 176, 214 176, 214 192 V242 Z" fill="#F5C97B" opacity="0.48" stroke="#D9A868" strokeWidth="1.2" />
      <rect x="160" y="232" width="62" height="18" stroke="#1E1518" strokeWidth="1.5" fill="none" />
      <path d="M230 148 C246 192, 240 242, 256 286 H266 V148 Z" fill="#28422B" />

      <path d="M634 310 V146 H900 V310 Z" fill="#5A4546" stroke="#8C594B" strokeWidth="1.4" />
      <path d="M626 148 L768 118 L910 148 Z" fill="#7D3628" />
      <path d="M686 242 V192 C686 176, 732 176, 732 192 V242 Z" fill="#F5C97B" opacity="0.48" stroke="#D9A868" strokeWidth="1.2" />
      <rect x="678" y="232" width="62" height="18" stroke="#1E1518" strokeWidth="1.5" fill="none" />
      <path d="M670 148 C654 192, 660 242, 644 286 H634 V148 Z" fill="#28422B" />

      {/* Crisscrossing Overhead Twinkling String Lights + Vietnamese/Taiwanese Red & Gold Silk Lanterns */}
      <path d="M220 148 Q450 212 680 148" stroke="#D9A868" strokeWidth="1.4" opacity="0.75" />
      <path d="M240 184 Q450 232 660 184" stroke="#F6D4A0" strokeWidth="1" opacity="0.5" />
      {[
        { x: 294, y: 164, c: '#D84E3A', cls: 'anim-lantern-a' },
        { x: 372, y: 180, c: '#E5A84B', cls: 'anim-lantern-b' },
        { x: 450, y: 186, c: '#C93A2B', cls: 'anim-lantern-a' },
        { x: 528, y: 180, c: '#E5A84B', cls: 'anim-lantern-b' },
        { x: 606, y: 164, c: '#D84E3A', cls: 'anim-lantern-a' },
      ].map((l) => (
        <g key={l.x} className={l.cls}>
          <circle cx={l.x} cy={l.y + 18} r="26" fill={l.c} opacity="0.26" />
          <line x1={l.x} y1={l.y - 4} x2={l.x} y2={l.y + 6} stroke="#E4B679" strokeWidth="1.2" />
          <ellipse cx={l.x} cy={l.y + 18} rx="12" ry="11" fill={l.c} />
          <rect x={l.x - 5} y={l.y + 29} width="10" height="3" fill="#F4C77E" />
          <line x1={l.x} y1={l.y + 32} x2={l.x} y2={l.y + 40} stroke="#F4C77E" strokeWidth="1.2" />
        </g>
      ))}

      {/* Golden Sparkler Farewell Starbursts */}
      {[
        { x: 278, y: 242 },
        { x: 622, y: 242 },
      ].map((s, idx) => (
        <g key={idx} opacity="0.92">
          <circle cx={s.x} cy={s.y} r="15" fill="#FFE09A" opacity="0.22" />
          <path
            d={`M${s.x} ${s.y - 9} L${s.x + 2} ${s.y - 2} L${s.x + 9} ${s.y} L${s.x + 2} ${s.y + 2} L${s.x} ${s.y + 9} L${s.x - 2} ${s.y + 2} L${s.x - 9} ${s.y} L${s.x - 2} ${s.y - 2} Z`}
            fill="#FFE4A3"
          />
        </g>
      ))}

      <path d="M0 292 Q450 274 900 292 V310 H0 Z" fill="#2A1B27" />
    </svg>
  );
}
