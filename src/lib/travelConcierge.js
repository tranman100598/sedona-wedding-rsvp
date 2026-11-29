/**
 * Smart travel & booking prefill helpers tailored for Tommy & Maxine's wedding
 * at Tlaquepaque Arts & Shopping Village (336 State Route 179, Sedona, AZ 86336).
 */

export const VENUE_INFO = {
  name: 'Tlaquepaque Arts & Shopping Village',
  address: '336 State Route 179, Sedona, AZ 86336',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Tlaquepaque+Arts+%26+Shopping+Village,+336+AZ-179,+Sedona,+AZ+86336',
};

export const ORIGIN_AIRPORTS = [
  // California & West Coast
  { code: 'LAX', label: 'Los Angeles (LAX)', region: 'West Coast' },
  { code: 'SNA', label: 'Orange County / Santa Ana (SNA)', region: 'West Coast' },
  { code: 'SAN', label: 'San Diego (SAN)', region: 'West Coast' },
  { code: 'SFO', label: 'San Francisco (SFO)', region: 'West Coast' },
  { code: 'SJC', label: 'San Jose (SJC)', region: 'West Coast' },
  { code: 'OAK', label: 'Oakland (OAK)', region: 'West Coast' },
  { code: 'SMF', label: 'Sacramento (SMF)', region: 'West Coast' },
  { code: 'SEA', label: 'Seattle (SEA)', region: 'West Coast' },
  { code: 'PDX', label: 'Portland (PDX)', region: 'West Coast' },
  { code: 'LAS', label: 'Las Vegas (LAS)', region: 'West Coast' },
  // Mountain, Texas & Midwest
  { code: 'DEN', label: 'Denver (DEN)', region: 'Central & Mountain' },
  { code: 'SLC', label: 'Salt Lake City (SLC)', region: 'Central & Mountain' },
  { code: 'DFW', label: 'Dallas / Fort Worth (DFW)', region: 'Central & Mountain' },
  { code: 'AUS', label: 'Austin (AUS)', region: 'Central & Mountain' },
  { code: 'IAH', label: 'Houston (IAH)', region: 'Central & Mountain' },
  { code: 'ORD', label: 'Chicago O’Hare (ORD)', region: 'Central & Mountain' },
  { code: 'MSP', label: 'Minneapolis (MSP)', region: 'Central & Mountain' },
  // East Coast
  { code: 'JFK', label: 'New York (JFK)', region: 'East Coast' },
  { code: 'EWR', label: 'Newark (EWR)', region: 'East Coast' },
  { code: 'BOS', label: 'Boston (BOS)', region: 'East Coast' },
  { code: 'DCA', label: 'Washington, D.C. (DCA)', region: 'East Coast' },
  { code: 'ATL', label: 'Atlanta (ATL)', region: 'East Coast' },
  { code: 'MIA', label: 'Miami (MIA)', region: 'East Coast' },
  // Taiwan & Vietnam International
  { code: 'TPE', label: 'Taipei Taoyuan, Taiwan (TPE)', region: 'Taiwan & Vietnam' },
  { code: 'KHH', label: 'Kaohsiung, Taiwan (KHH)', region: 'Taiwan & Vietnam' },
  { code: 'SGN', label: 'Ho Chi Minh City, Vietnam (SGN)', region: 'Taiwan & Vietnam' },
  { code: 'HAN', label: 'Hanoi, Vietnam (HAN)', region: 'Taiwan & Vietnam' },
];

export const DESTINATION_AIRPORTS = [
  {
    code: 'PHX',
    name: 'Phoenix Sky Harbor (PHX)',
    driveNote: '~2 hr scenic drive north via I-17 & SR-179 to Tlaquepaque',
    bestFor: 'Most nonstop flights & largest car rental selection',
  },
  {
    code: 'FLG',
    name: 'Flagstaff Pulliam (FLG)',
    driveNote: '~45 min drive south through Oak Creek Canyon to Tlaquepaque',
    bestFor: 'Closest airport (regional flights via PHX or DFW)',
  },
];

export const TLAQUEPAQUE_HOTELS = [
  {
    id: 'los-abrigados',
    name: 'Hilton Vacation Club Los Abrigados Resort & Spa',
    shortName: 'Los Abrigados Resort & Spa',
    distance: '2-min walk (0.1 mi)',
    category: 'walking',
    priceTier: '$$$',
    vibe: 'Right next door to Tlaquepaque along Oak Creek — spacious suites, pool & spa.',
    address: '160 Portal Ln, Sedona, AZ',
    searchQuery: 'Hilton Vacation Club Los Abrigados Resort Spa Sedona',
  },
  {
    id: 'el-portal',
    name: 'El Portal Sedona Hotel',
    shortName: 'El Portal Sedona Hotel',
    distance: '2-min walk (0.1 mi)',
    category: 'walking',
    priceTier: '$$$$',
    vibe: 'Steps from Tlaquepaque courtyards — intimate adobe hacienda boutique luxury.',
    address: '95 Portal Ln, Sedona, AZ',
    searchQuery: 'El Portal Sedona Hotel',
  },
  {
    id: 'inn-above-oak-creek',
    name: 'Inn Above Oak Creek',
    shortName: 'Inn Above Oak Creek',
    distance: '4-min walk (0.2 mi)',
    category: 'walking',
    priceTier: '$$$',
    vibe: 'Peaceful creekside decks & boutique rooms an easy stroll from the venue.',
    address: '556 AZ-179, Sedona, AZ',
    searchQuery: 'Inn Above Oak Creek Sedona',
  },
  {
    id: 'arabella',
    name: 'Arabella Hotel Sedona',
    shortName: 'Arabella Hotel Sedona',
    distance: '8-min walk / 2-min drive (0.4 mi)',
    category: 'value',
    priceTier: '$$',
    vibe: 'Great value near Tlaquepaque with red-rock views, heated pool & free breakfast.',
    address: '725 AZ-179, Sedona, AZ',
    searchQuery: 'Arabella Hotel Sedona',
  },
  {
    id: 'lauberge',
    name: "L'Auberge de Sedona",
    shortName: "L'Auberge de Sedona",
    distance: '3-min drive (0.5 mi)',
    category: 'luxury',
    priceTier: '$$$$',
    vibe: 'Iconic romantic creekside cottages & fine dining tucked beneath sycamore trees.',
    address: "301 L'Auberge Ln, Sedona, AZ",
    searchQuery: "L'Auberge de Sedona",
  },
  {
    id: 'amara',
    name: 'Amara Resort & Spa',
    shortName: 'Amara Resort & Spa',
    distance: '4-min drive (0.7 mi)',
    category: 'luxury',
    priceTier: '$$$$',
    vibe: 'Uptown creekside resort with zero-edge pool, canyon backdrop & modern rooms.',
    address: '100 Amara Ln, Sedona, AZ',
    searchQuery: 'Amara Resort and Spa Sedona',
  },
];

function formatMmDdYyyy(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-');
  return `${m}/${d}/${y}`;
}

export function formatNiceDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function buildGoogleFlightsUrl({ origin, dest, departDate, returnDate, pax, airlineName }) {
  const parts = [`Flights from ${origin} to ${dest}`];
  if (airlineName) parts.push(`on ${airlineName}`);
  if (departDate && returnDate) {
    parts.push(`${departDate} through ${returnDate}`);
  } else if (departDate) {
    parts.push(`on ${departDate}`);
  }
  if (pax > 1) parts.push(`${pax} adults`);
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(parts.join(' '))}`;
}

/**
 * Returns tailored, one-click prefilled airline options based on origin & arrival airport.
 */
export function getAvailableAirlines({ origin, dest = 'PHX', departDate, returnDate, pax = 1 }) {
  const orig = (origin || '').trim().toUpperCase();
  const target = (dest || 'PHX').trim().toUpperCase();
  const adults = Math.max(1, Number(pax) || 1);

  const mkGoogleAirline = (id, name, note) => ({
    id,
    name,
    note,
    url: buildGoogleFlightsUrl({
      origin: orig,
      dest: target,
      departDate,
      returnDate,
      pax: adults,
      airlineName: name,
    }),
  });

  const airlines = [];

  if (target === 'FLG') {
    airlines.push(
      mkGoogleAirline('american', 'American Airlines', 'Primary carrier into Flagstaff (via PHX/DFW)')
    );
  } else if (['TPE', 'KHH'].includes(orig)) {
    airlines.push(
      mkGoogleAirline('starlux', 'STARLUX Airlines', 'Taiwanese flagship · Taipei ↔ Phoenix / West Coast'),
      mkGoogleAirline('china-airlines', 'China Airlines', 'Taiwanese carrier · Taipei ↔ Phoenix / LAX'),
      mkGoogleAirline('eva-air', 'EVA Air', '5-star Taipei carrier via LAX / SFO'),
      {
        id: 'united',
        name: 'United Airlines',
        note: 'Transpacific via SFO to PHX',
        url: `https://www.united.com/en/us/fsr/choose-flights?f=${orig}&t=${target}&d=${departDate}&r=${returnDate}&px=${adults}&taxng=1&newHP=True&clm=7&st=bestmatches`,
      }
    );
  } else if (['SGN', 'HAN'].includes(orig)) {
    airlines.push(
      mkGoogleAirline('eva-air', 'EVA Air', 'Popular Vietnam → Taipei → West Coast / PHX'),
      mkGoogleAirline('china-airlines', 'China Airlines', 'Vietnam → Taipei → PHX / LAX'),
      mkGoogleAirline('starlux', 'STARLUX Airlines', 'Vietnam → Taipei → PHX / West Coast'),
      mkGoogleAirline('ana', 'ANA', 'Vietnam → Tokyo → West Coast / PHX'),
      {
        id: 'united',
        name: 'United Airlines',
        note: 'Connects via SFO / LAX to PHX',
        url: `https://www.united.com/en/us/fsr/choose-flights?f=${orig}&t=${target}&d=${departDate}&r=${returnDate}&px=${adults}&taxng=1&newHP=True&clm=7&st=bestmatches`,
      }
    );
  } else {
    // Domestic US routes into PHX
    const southwestHubs = [
      'LAX', 'SNA', 'SAN', 'SFO', 'SJC', 'OAK', 'SMF', 'SEA', 'PDX', 'LAS',
      'DEN', 'SLC', 'DFW', 'AUS', 'IAH', 'ORD', 'MSP', 'BOS', 'DCA', 'ATL',
    ];
    const alaskaHubs = ['SEA', 'PDX', 'SFO', 'SJC', 'LAX', 'SAN', 'SNA'];

    if (!orig || southwestHubs.includes(orig)) {
      airlines.push({
        id: 'southwest',
        name: 'Southwest Airlines',
        note: 'Major PHX hub · frequent nonstop flights',
        url: `https://www.southwest.com/air/booking/select.html?originationAirportCode=${orig}&destinationAirportCode=${target}&departureDate=${departDate}&returnDate=${returnDate}&adultPassengersCount=${adults}&tripType=roundtrip`,
      });
    }

    airlines.push(
      mkGoogleAirline('american', 'American Airlines', 'Largest PHX hub · nonstop from most US cities')
    );

    airlines.push({
      id: 'delta',
      name: 'Delta Air Lines',
      note: 'Direct & connecting flights into PHX',
      url: `https://www.delta.com/flight-search/search?tripType=ROUND_TRIP&departureDate=${departDate}&returnDate=${returnDate}&originCity=${orig}&destinationCity=${target}&paxCount=${adults}`,
    });

    airlines.push({
      id: 'united',
      name: 'United Airlines',
      note: 'Direct from SFO, DEN, ORD, IAH, EWR & more',
      url: `https://www.united.com/en/us/fsr/choose-flights?f=${orig}&t=${target}&d=${departDate}&r=${returnDate}&px=${adults}&taxng=1&newHP=True&clm=7&st=bestmatches`,
    });

    if (alaskaHubs.includes(orig)) {
      airlines.push({
        id: 'alaska',
        name: 'Alaska Airlines',
        note: 'West Coast nonstop flights into PHX',
        url: `https://www.alaskaair.com/planbook/shoppingstart?A=${adults}&O=${orig}&D=${target}&OD=${departDate}&RD=${returnDate}&RT=true`,
      });
    }
  }

  // Always include comparison aggregators prefilled with exact dates & route
  airlines.push({
    id: 'google-flights',
    name: 'Compare All on Google Flights',
    note: 'Side-by-side prices across every airline',
    isAggregator: true,
    url: buildGoogleFlightsUrl({ origin: orig, dest: target, departDate, returnDate, pax: adults }),
  });

  if (orig && departDate && returnDate) {
    airlines.push({
      id: 'kayak-flights',
      name: 'Compare on KAYAK',
      note: 'Bundle & fare calendar view',
      isAggregator: true,
      url: `https://www.kayak.com/flights/${orig}-${target}/${departDate}/${returnDate}/${adults}adults?sort=bestflight_a`,
    });
  }

  return airlines;
}

/**
 * Returns prefilled rental car booking links using the guest's arrival airport & dates.
 */
export function getRentalCarLinks({ pickupCode = 'PHX', arrivalDate, departureDate }) {
  const code = (pickupCode || 'PHX').toUpperCase();
  const pickupLabel = code === 'FLG' ? 'Flagstaff, AZ (FLG)' : 'Phoenix, AZ (PHX)';
  const turoLocation = code === 'FLG' ? 'Flagstaff, AZ' : 'Phoenix Sky Harbor International Airport';
  const startMmDd = formatMmDdYyyy(arrivalDate);
  const endMmDd = formatMmDdYyyy(departureDate);

  const kayakBase =
    arrivalDate && departureDate
      ? `https://www.kayak.com/cars/${code}/${arrivalDate}/${departureDate}`
      : `https://www.kayak.com/cars/${code}`;

  return [
    {
      id: 'kayak-all',
      name: 'Compare All Cars (KAYAK)',
      badge: 'Best Deals',
      url: `${kayakBase}?sort=rank_a`,
    },
    {
      id: 'expedia-cars',
      name: 'Expedia Rental Cars',
      badge: 'Prefilled',
      url: `https://www.expedia.com/carsearch?locn=${encodeURIComponent(pickupLabel)}&date1=${encodeURIComponent(startMmDd)}&date2=${encodeURIComponent(endMmDd)}&time1=1200PM&time2=1200PM`,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      badge: code,
      url: `${kayakBase}?fs=caragency=ET`,
    },
    {
      id: 'hertz',
      name: 'Hertz',
      badge: code,
      url: `${kayakBase}?fs=caragency=ZE`,
    },
    {
      id: 'turo',
      name: 'Turo (SUVs & Convertibles)',
      badge: 'Local Cars',
      url: `https://turo.com/us/en/search?location=${encodeURIComponent(turoLocation)}&startDate=${encodeURIComponent(startMmDd)}&endDate=${encodeURIComponent(endMmDd)}`,
    },
  ];
}

/**
 * Returns prefilled hotel booking links for any hotel near Tlaquepaque.
 */
export function getHotelBookingLinks(hotel, { arrivalDate, departureDate, guests = 2 }) {
  const adults = Math.max(1, Number(guests) || 2);
  const rooms = Math.max(1, Math.ceil(adults / 2));

  const bookingParams = new URLSearchParams({
    ss: hotel.searchQuery,
    group_adults: String(adults),
    no_rooms: String(rooms),
  });
  if (arrivalDate) bookingParams.set('checkin', arrivalDate);
  if (departureDate) bookingParams.set('checkout', departureDate);

  const expediaParams = new URLSearchParams({
    destination: hotel.searchQuery,
    adults: String(adults),
  });
  if (arrivalDate) expediaParams.set('startDate', arrivalDate);
  if (departureDate) expediaParams.set('endDate', departureDate);

  return {
    bookingUrl: `https://www.booking.com/searchresults.html?${bookingParams.toString()}`,
    expediaUrl: `https://www.expedia.com/Hotel-Search?${expediaParams.toString()}`,
  };
}
