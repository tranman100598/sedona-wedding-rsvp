/**
 * Curated Sedona Explore Guide, Weekend Food & Drinks, Couple Trivia,
 * and Cocktail Hour Bingo content for Tommy & Maxine's unified wedding app.
 */

export const EXPLORE_SPOTS = [
  {
    id: 'tlaquepaque-village',
    category: 'food',
    name: 'Tlaquepaque Arts & Shopping Village',
    distance: 'Venue · 0 min',
    tag: 'Galleries & Dining',
    description:
      'Our wedding venue! Stroll the cobblestone plazas, sycamore trees, fine art galleries, The Chai Spot, and Oak Creek Brewery before or after wedding events.',
    tip: 'Come an hour early on Friday afternoon to browse the galleries while the courtyard light is golden.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Tlaquepaque+Arts+and+Shopping+Village+Sedona+AZ',
  },
  {
    id: 'airport-mesa',
    category: 'hikes',
    name: 'Airport Mesa Sunset Overlook',
    distance: '7 min drive',
    tag: 'Effortless Views',
    description:
      'Panoramic 360° views of Cathedral Rock, Bell Rock, and Thunder Mountain — zero intense hiking required, just a short walk from the overlook lot.',
    tip: 'Arrive 35 minutes before sunset; bring a light jacket since desert temperatures drop quickly at dusk.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sedona+Airport+Scenic+Overlook+AZ',
  },
  {
    id: 'cathedral-rock',
    category: 'hikes',
    name: 'Cathedral Rock Trail',
    distance: '10 min drive',
    tag: 'Iconic Climb · Moderate',
    description:
      'Sedona’s most photographed red rock spire. A short, steep 1.2-mile scramble rewards you with jaw-dropping canyon saddle views.',
    tip: 'Sedona Shuttle runs free to the trailhead Thu–Sun when parking fills up — wear grippy sneakers.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cathedral+Rock+Trailhead+Sedona+AZ',
  },
  {
    id: 'bell-rock',
    category: 'hikes',
    name: 'Bell Rock & Courthouse Butte Loop',
    distance: '12 min drive',
    tag: 'Easy–Moderate Trail',
    description:
      'Flat, wide red-earth trail circling two iconic formations — great for families, morning strolls, or anyone wanting big views without steep climbs.',
    tip: 'Morning light (7:30–9:30 AM) hits the red rock faces with the warmest glow.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bell+Rock+Trailhead+Sedona+AZ',
  },
  {
    id: 'boynton-canyon',
    category: 'hikes',
    name: 'Boynton Canyon & Vista Trail',
    distance: '18 min drive',
    tag: 'Canyon & Forest',
    description:
      'A peaceful blend of towering red sandstone walls and shaded pine forest — take the quick 1-mile Vista spur or continue deeper into the canyon.',
    tip: 'Grab a $5 Red Rock Pass (or use an America the Beautiful National Parks pass) for trailhead parking.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Boynton+Canyon+Trailhead+Sedona+AZ',
  },
  {
    id: 'chai-spot-coffee',
    category: 'coffee',
    name: 'The Chai Spot & Creekside Coffee',
    distance: '0–4 min from venue',
    tag: 'Tea & Coffee',
    description:
      'Sip spiced chai on plush cushions right inside Tlaquepaque, or walk up to Creekside Coffee for espresso overlooking red rock views.',
    tip: 'Perfect low-key morning hangout before Saturday’s events.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Chai+Spot+Tlaquepaque+Sedona+AZ',
  },
  {
    id: 'elote-mariposa',
    category: 'food',
    name: 'Elote Café & Mariposa Grill',
    distance: '5–8 min drive',
    tag: 'Sedona Favorites',
    description:
      'Two of Sedona’s most beloved dining spots — Elote for modern Southwest flavors (book ahead!) and Mariposa for sweeping sunset patio views.',
    tip: 'Make dinner reservations 3–4 weeks early if you are arriving Thursday or staying Sunday night.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Elote+Cafe+Sedona+AZ',
  },
  {
    id: 'oak-creek-drive',
    category: 'daytrips',
    name: 'Oak Creek Canyon Scenic Drive (89A)',
    distance: '5 min north',
    tag: 'Scenic Drive',
    description:
      'One of America’s prettiest drives — winding past sycamore groves, red canyon walls, and cool creek pull-offs up toward Flagstaff.',
    tip: 'Stop at Oak Creek Vista at the top of the switchbacks for dramatic canyon overlooks and local Navajo jewelry stands.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Oak+Creek+Vista+Sedona+AZ',
  },
];

export const WEEKEND_FOOD_HIGHLIGHTS = [
  {
    event: 'Cocktail Hour (Patio de las Campanas)',
    items: [
      'Signature Cocktails: Oolong Boba Old Fashioned, Lychee Prickly-Pear Spritz & Spicy Tamarind Margarita',
      'Zero-Proof Bar: High-Mountain Taiwanese Oolong & Desert Jasmine Boba Tea',
      'Passed Bites: Fresh Lotus-Stem Summer Rolls, Bánh Mì Sliders & Truffle Pork Dumplings',
    ],
  },
  {
    event: 'Dinner Service & Speeches (Patio del Norte)',
    items: [
      'Plated Entrées: Lemongrass Five-Spice Short Rib, Ginger-Oolong Sea Bass, or Golden Tofu & Lotus Claypot',
      'Family Speeches & Table Toasts (Chúc Sức Khỏe · 乾杯!) woven throughout dinner service',
    ],
  },
  {
    event: 'Dancing & Sparkler Send-Off',
    items: [
      'Full Open Bar, Late-Night Taiwanese Popcorn Chicken & Vietnamese Cà Phê Espresso Martinis',
      'Grand Sparkler Farewell Tunnel beneath Tlaquepaque’s glowing archway',
    ],
  },
];

export const TRIVIA_QUESTIONS = [
  {
    id: 'q1',
    question: 'What does the vermilion "囍" (Song Hỷ / Double Happiness) seal symbolize?',
    options: [
      'Two hearts & two families united in shared joy',
      'The twin peaks of Cathedral Rock',
      'Two cups of iced coffee every morning',
      'A secret Sedona hiking trail',
    ],
    answerIndex: 0,
    funFact: 'Used in both Vietnamese and Taiwanese wedding traditions, 囍 doubles the character for joy (喜) to bless the couple and both families.',
  },
  {
    id: 'q2',
    question: 'What makes Tommy & Maxine’s Sedona wedding extra special?',
    options: [
      'They are already legally married and finally throwing the big celebration!',
      'They met at a Sedona gas station yesterday',
      'It takes place inside a hot air balloon',
      'Everyone must arrive on horseback',
    ],
    answerIndex: 0,
    funFact: 'Already husband and wife — now bringing everyone together in Sedona to celebrate properly!',
  },
  {
    id: 'q3',
    question: 'Where in Sedona are our wedding celebrations taking place?',
    options: [
      'Grand Canyon South Rim',
      'Tlaquepaque Arts & Shopping Village',
      'Phoenix Convention Center',
      'Hoover Dam Overlook',
    ],
    answerIndex: 1,
    funFact: 'Tlaquepaque’s sycamore courtyards, fountains, and stone arches sit right along Oak Creek on SR-179.',
  },
  {
    id: 'q4',
    question: 'Which two cultural heritages inspired our weekend food, tea, and design?',
    options: [
      'Italian & Icelandic',
      'Vietnamese & Taiwanese',
      'French & Peruvian',
      'Greek & Moroccan',
    ],
    answerIndex: 1,
    funFact: 'From Morning Tea Ceremony (Lễ Vu Quy · 奉茶) to boba cocktails, bánh mì sliders, and Cà Phê Sữa Đá brunch!',
  },
  {
    id: 'q5',
    question: 'What should you definitely pack for a Sedona October evening?',
    options: [
      'A heavy snow parka',
      'A light wrap or jacket for crisp desert evenings',
      'Scuba fins',
      'An umbrella for monsoon snow',
    ],
    answerIndex: 1,
    funFact: 'Sedona sits at 4,350 ft elevation — sunny ~74°F afternoons cool down into crisp ~46–50°F starlight evenings.',
  },
];

export const BINGO_CELLS = [
  { id: 'b0', title: 'Toast With New Family', sub: 'Clink glasses with someone from the other side' },
  { id: 'b1', title: 'Boba or Tea Sip', sub: 'Enjoy a boba cocktail, oolong, or cà phê' },
  { id: 'b2', title: 'Sycamore Photo', sub: 'Snap a photo beneath Tlaquepaque’s trees' },
  { id: 'b3', title: 'Spot the 囍 Seal', sub: 'Find a Double Happiness detail at the venue' },
  { id: 'b4', title: 'FREE · Celebrate!', sub: 'Cheer for Tommy & Maxine!' },
  { id: 'b5', title: 'Red Rock Glow', sub: 'Catch a sunset view of Sedona’s red rocks' },
  { id: 'b6', title: 'Heritage Moment', sub: 'Admire an Áo Dài, Qipao, or lantern display' },
  { id: 'b7', title: 'Dance Floor Move', sub: 'Hit the dance floor with a friend or relative' },
  { id: 'b8', title: 'Send a Blessing', sub: 'Leave a note on the live Blessings Wall' },
];

export const DESERT_TIPS = [
  { label: 'October Weather', text: 'Warm ~74°F sunny afternoons, crisp ~48°F nights — bring a light wrap for outdoor evening dancing.' },
  { label: 'Elevation & Hydration', text: 'Sedona sits at 4,350 ft in high desert air. Drink extra water — especially before sunset cocktails!' },
  { label: 'Footwear at Tlaquepaque', text: 'Tlaquepaque has charming historic cobblestone walkways — block heels, wedges, or dress flats work best.' },
  { label: 'Trail Parking', text: 'Popular trailheads use the free Sedona Shuttle (Thu–Sun) or a $5 daily Red Rock Pass.' },
];
