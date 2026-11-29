/**
 * Unified API client for Sedona Wedding RSVP.
 * Uses the Express + SQLite backend when available, and automatically falls back
 * to a full localStorage-backed store when hosted statically (e.g. GitHub Pages).
 */

const STORAGE_KEY = 'sedona_rsvp_static_store_v6';
let mode = 'unknown'; // 'unknown' | 'server' | 'static'

function createInitialStaticState() {
  const allEvents = [
    'chapel',
    'cocktail',
    'ceremony',
    'dinner-speeches',
    'dance',
    'sparkler-farewell',
  ];
  // General guests arrive at 4:15 PM for Cocktail Hour (Chapel is Family & Bridal Party only)
  const mainEvents = [
    'cocktail',
    'ceremony',
    'dinner-speeches',
    'dance',
    'sparkler-farewell',
  ];

  return {
    adminPin: '8888',
    nextHouseholdId: 6,
    nextGuestId: 12,
    wedding: {
      partnerOne: 'Tommy Tran',
      partnerTwo: 'Maxine Yang',
      monogram: 'T & M',
      weddingDateLabel: 'Saturday, October 17, 2026',
      weddingIsoStart: '2026-10-16',
      weddingIsoEnd: '2026-10-18',
      rsvpDeadline: 'August 15, 2026',
      locationLabel: 'Sedona, Arizona',
      venueName: 'Tlaquepaque Arts & Shopping Village',
      venueAddress: '336 State Route 179, Sedona, AZ 86336',
      storyHeading: 'Already Married, Finally Celebrating With Everyone We Love',
      storyBody:
        'We made it official quietly, and now we are gathering our families and closest friends among the sycamore courtyards and red rocks of Tlaquepaque in Sedona — a celebration where desert warmth meets our Vietnamese and Taiwanese roots.',
      allowOpenRsvp: true,
    },
    events: [
      {
        id: 'chapel',
        titleEn: 'Chapel Gathering (Family & Bridal Party)',
        titleVi: 'Nghi Lễ Nhà Nguyện (Gia Đình & Phù Dâu/Rể)',
        titleZh: '教堂祝福儀式（親友與伴郎伴娘）',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '3:30 PM – 4:15 PM',
        venue: 'Tlaquepaque Chapel',
        attire: 'Desert Formal / Áo Dài / Qipao',
        description:
          'An intimate gathering inside Tlaquepaque’s historic stone chapel for our families, bridesmaids, and groomsmen before welcoming all guests at cocktail hour.',
        illustration: 'chapel',
        defaultInvited: false,
      },
      {
        id: 'cocktail',
        titleEn: 'Cocktail Hour',
        titleVi: 'Tiệc Cocktail Khai Vị',
        titleZh: '戶外雞尾酒時光',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '4:15 PM – 5:15 PM',
        venue: 'Patio de las Campanas, Tlaquepaque',
        attire: 'Desert Formal',
        description:
          'Mingle beneath the sycamores with signature Vietnamese-Taiwanese cocktails, boba mocktails, passed bites, and live Cocktail Hour Trivia & Bingo.',
        illustration: 'cocktail',
        defaultInvited: true,
      },
      {
        id: 'ceremony',
        titleEn: 'Courtyard Ceremony',
        titleVi: 'Lễ Tuyên Thệ Chính Thức',
        titleZh: '紅岩庭園證婚儀式',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '5:15 PM – 6:00 PM',
        venue: 'Patio del Norte, Tlaquepaque',
        attire: 'Desert Formal (Terracotta, Sage, Gold or Black)',
        description:
          'Our official wedding ceremony and vow celebration framed by Tlaquepaque’s stone arches as golden hour glows across Sedona.',
        illustration: 'ceremony',
        defaultInvited: true,
      },
      {
        id: 'dinner-speeches',
        titleEn: 'Dinner Service & Speeches',
        titleVi: 'Tiệc Tối & Phát Biểu Chúc Mừng',
        titleZh: '晚宴與親友致詞',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '6:00 PM – 8:00 PM',
        venue: 'Patio del Norte, Tlaquepaque',
        attire: 'Desert Formal',
        description:
          'Plated Vietnamese-Taiwanese × desert dinner service beneath warm lanterns, with heartfelt family speeches and celebratory toasts (Chúc Sức Khỏe · 乾杯!) woven throughout dinner.',
        illustration: 'dinner',
        defaultInvited: true,
      },
      {
        id: 'dance',
        titleEn: 'Dancing Under the Lanterns',
        titleVi: 'Khiêu Vũ Dưới Ánh Đèn Lồng',
        titleZh: '星空舞會',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '8:00 PM – 10:00 PM',
        venue: 'Patio del Norte, Tlaquepaque',
        attire: 'Bring Dancing Shoes',
        description:
          'First dances, open bar, late-night snacks, and a packed dance floor powered by your live song requests under the Sedona night sky.',
        illustration: 'dance',
        defaultInvited: true,
      },
      {
        id: 'sparkler-farewell',
        titleEn: 'Sparkler Farewell Send-Off',
        titleVi: 'Tiễn Biệt Pháo Hoa Sáng',
        titleZh: '仙女棒歡送儀式',
        dayLabel: 'Saturday, Oct 17',
        timeLabel: '10:00 PM – 10:30 PM',
        venue: 'Tlaquepaque Main Archway',
        attire: 'Grab a Sparkler!',
        description:
          'Line the cobblestone archway with glowing sparklers to send Tommy & Maxine off in true Sedona starlight magic!',
        illustration: 'sparklers',
        defaultInvited: true,
      },
    ],
    entrees: [
      {
        id: 'short-rib',
        name: 'Lemongrass & Five-Spice Braised Short Rib',
        subtitle: 'Charred scallion mash, pickled lotus stem, tamarind-shallot jus',
        tags: ['Gluten-Free', 'Signature'],
      },
      {
        id: 'sea-bass',
        name: 'Steamed Ginger-Oolong Chilean Sea Bass',
        subtitle: 'Baby bok choy, crispy ginger threads, toasted sesame jasmine rice',
        tags: ['Pescatarian', 'Dairy-Free'],
      },
      {
        id: 'lotus-claypot',
        name: 'Golden Tofu & Lotus Root Claypot',
        subtitle: 'King oyster mushrooms, roasted desert squash, aromatic herb broth',
        tags: ['Vegan', 'Gluten-Free'],
      },
      {
        id: 'kids-bowl',
        name: 'Little Traveler Noodle Bowl (Kids)',
        subtitle: 'Warm buttered rice noodles, tender honey-soy chicken, fresh fruit',
        tags: ['Kids Menu'],
      },
    ],
    households: [
      {
        id: 1,
        inviteCode: 'LOTUS26',
        householdName: 'The Nguyen Family',
        email: 'linh.nguyen@example.com',
        phone: '',
        invitedEvents: [...allEvents],
        allowPlusOne: false,
        rsvpStatus: 'pending',
        companionPassCode: '',
        arrivalDate: '',
        departureDate: '',
        lodging: '',
        needsShuttle: false,
        songRequest: '',
        blessingNote: '',
        updatedAt: '',
        guests: [
          {
            id: 1,
            fullName: 'Linh Nguyen',
            isPlusOne: false,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'pending'])),
          },
          {
            id: 2,
            fullName: 'Tuan Nguyen',
            isPlusOne: false,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'pending'])),
          },
          {
            id: 3,
            fullName: 'Mai Nguyen',
            isPlusOne: false,
            isChild: true,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'pending'])),
          },
        ],
      },
      {
        id: 2,
        inviteCode: 'OOLONG26',
        householdName: 'The Chen-Lin Household',
        email: 'wei.chen@example.com',
        phone: '',
        invitedEvents: [...allEvents],
        allowPlusOne: false,
        rsvpStatus: 'pending',
        companionPassCode: '',
        arrivalDate: '',
        departureDate: '',
        lodging: '',
        needsShuttle: false,
        songRequest: '',
        blessingNote: '',
        updatedAt: '',
        guests: [
          {
            id: 4,
            fullName: 'Wei-Ting Chen',
            isPlusOne: false,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'pending'])),
          },
          {
            id: 5,
            fullName: 'Shu-Fen Lin',
            isPlusOne: false,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'pending'])),
          },
        ],
      },
      {
        id: 3,
        inviteCode: 'MESA26',
        householdName: 'Alex Tran & Guest',
        email: 'alex.tran@example.com',
        phone: '',
        invitedEvents: [...mainEvents],
        allowPlusOne: true,
        rsvpStatus: 'pending',
        companionPassCode: '',
        arrivalDate: '',
        departureDate: '',
        lodging: '',
        needsShuttle: false,
        songRequest: '',
        blessingNote: '',
        updatedAt: '',
        guests: [
          {
            id: 6,
            fullName: 'Alex Tran',
            isPlusOne: false,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(mainEvents.map((e) => [e, 'pending'])),
          },
          {
            id: 7,
            fullName: 'Guest of Alex Tran',
            isPlusOne: true,
            isChild: false,
            entreeId: '',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(mainEvents.map((e) => [e, 'pending'])),
          },
        ],
      },
      {
        id: 4,
        inviteCode: 'SUNSET26',
        householdName: 'Hannah Wu & Jordan Reyes',
        email: 'hannah.wu@example.com',
        phone: '(480) 555-0194',
        invitedEvents: [...mainEvents],
        allowPlusOne: false,
        rsvpStatus: 'attending',
        companionPassCode: 'SED-4821',
        arrivalDate: '2026-10-16',
        departureDate: '2026-10-19',
        travelOriginType: 'in-state',
        lodging: "L'Auberge de Sedona",
        liquorPreferences: ['Tequila / Mezcal', 'White / Rosé Wine'],
        signatureCocktailVote: 'lychee-prickly-spritz',
        barNotes: 'Casamigos Blanco or crisp Pinot Grigio!',
        needsShuttle: true,
        songRequest: 'September — Earth, Wind & Fire',
        blessingNote:
          'So thrilled to finally celebrate you two under the Sedona stars! Chúc trăm năm hạnh phúc & 百年好合!',
        updatedAt: '2026-11-20T18:30:00.000Z',
        guests: [
          {
            id: 8,
            fullName: 'Hannah Wu',
            isPlusOne: false,
            isChild: false,
            entreeId: 'sea-bass',
            dietaryTags: ['Shellfish Allergy'],
            allergyNotes: 'No shrimp or crab please',
            eventResponses: Object.fromEntries(mainEvents.map((e) => [e, 'attending'])),
          },
          {
            id: 9,
            fullName: 'Jordan Reyes',
            isPlusOne: false,
            isChild: false,
            entreeId: 'short-rib',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(mainEvents.map((e) => [e, 'attending'])),
          },
        ],
      },
      {
        id: 5,
        inviteCode: 'JADE26',
        householdName: 'Kevin & Chloe Pham',
        email: 'kevin.pham@example.com',
        phone: '(650) 555-0148',
        invitedEvents: [...allEvents],
        allowPlusOne: false,
        rsvpStatus: 'attending',
        companionPassCode: 'SED-7319',
        arrivalDate: '2026-10-15',
        departureDate: '2026-10-18',
        travelOriginType: 'out-of-state',
        departureAirport: 'SFO',
        arrivalAirport: 'PHX',
        flightBooked: true,
        flightDetails: 'Southwest WN 1420 landing at PHX at 1:30 PM',
        lodging: 'Los Abrigados Resort & Spa',
        liquorPreferences: ['Cognac / Hennessy', 'Whiskey / Bourbon', 'Mocktails & Boba Tea Only'],
        signatureCocktailVote: 'oolong-old-fashioned',
        barNotes: 'Hennessy for table toasts + extra boba tea!',
        needsShuttle: true,
        songRequest: 'Beyond — Leon Bridges',
        blessingNote: 'Cannot wait for the morning tea ceremony and boba in the desert!',
        updatedAt: '2026-11-22T21:15:00.000Z',
        guests: [
          {
            id: 10,
            fullName: 'Kevin Pham',
            isPlusOne: false,
            isChild: false,
            entreeId: 'short-rib',
            dietaryTags: [],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'attending'])),
          },
          {
            id: 11,
            fullName: 'Chloe Pham',
            isPlusOne: false,
            isChild: false,
            entreeId: 'lotus-claypot',
            dietaryTags: ['Vegan'],
            allergyNotes: '',
            eventResponses: Object.fromEntries(allEvents.map((e) => [e, 'attending'])),
          },
        ],
      },
    ],
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = createInitialStaticState();
  saveStore(initial);
  return initial;
}

function saveStore(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

function makeInviteCode(name) {
  const clean = (name || 'GUEST').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
  return `${clean || 'SEDONA'}${Math.floor(10 + Math.random() * 89)}`;
}

async function detectMode() {
  if (mode !== 'unknown') return mode;
  try {
    const res = await fetch('/api/wedding');
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('application/json')) {
      mode = 'server';
      return mode;
    }
  } catch {
    // static hosting
  }
  mode = 'static';
  return mode;
}

export async function getWeddingConfig() {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/wedding');
    if (!res.ok) throw new Error('Unable to load wedding details.');
    return res.json();
  }
  const s = loadStore();
  return { wedding: s.wedding, events: s.events, entrees: s.entrees };
}

export async function lookupHousehold(query) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/rsvp/lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not look up invitation.');
    return data;
  }

  const s = loadStore();
  const q = String(query || '').trim();
  const upper = q.toUpperCase();
  const exact = s.households.find((h) => h.inviteCode.toUpperCase() === upper);
  if (exact) return { matches: [structuredClone(exact)] };

  const low = q.toLowerCase();
  const matches = s.households
    .filter(
      (h) =>
        h.householdName.toLowerCase().includes(low) ||
        h.email.toLowerCase().includes(low) ||
        h.guests.some((g) => g.fullName.toLowerCase().includes(low))
    )
    .slice(0, 8)
    .map((h) => structuredClone(h));
  return { matches };
}

export async function getHouseholdByCode(code) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch(`/api/rsvp/household/${encodeURIComponent(code)}`);
    if (!res.ok) throw new Error('Invitation code not found.');
    return res.json();
  }
  const s = loadStore();
  const found = s.households.find(
    (h) => h.inviteCode.toUpperCase() === String(code || '').trim().toUpperCase()
  );
  if (!found) throw new Error('Invitation code not found.');
  return { household: structuredClone(found) };
}

export async function openRegisterHousehold({ fullName, email, extraGuestName }) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/rsvp/open-register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, extraGuestName }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not start RSVP.');
    return data;
  }

  const s = loadStore();
  const defaultEvents = s.events.filter((e) => e.defaultInvited).map((e) => e.id);
  const guests = [
    {
      id: s.nextGuestId++,
      fullName: fullName.trim(),
      isPlusOne: false,
      isChild: false,
      entreeId: '',
      dietaryTags: [],
      allergyNotes: '',
      eventResponses: Object.fromEntries(defaultEvents.map((id) => [id, 'pending'])),
    },
  ];
  if (extraGuestName?.trim()) {
    guests.push({
      id: s.nextGuestId++,
      fullName: extraGuestName.trim(),
      isPlusOne: true,
      isChild: false,
      entreeId: '',
      dietaryTags: [],
      allergyNotes: '',
      eventResponses: Object.fromEntries(defaultEvents.map((id) => [id, 'pending'])),
    });
  }
  const h = {
    id: s.nextHouseholdId++,
    inviteCode: makeInviteCode(fullName),
    householdName: extraGuestName?.trim()
      ? `${fullName.trim()} & ${extraGuestName.trim()}`
      : fullName.trim(),
    email: (email || '').trim(),
    phone: '',
    invitedEvents: defaultEvents,
    allowPlusOne: Boolean(extraGuestName?.trim()),
    rsvpStatus: 'pending',
    companionPassCode: '',
    arrivalDate: '',
    departureDate: '',
    lodging: '',
    needsShuttle: false,
    songRequest: '',
    blessingNote: '',
    updatedAt: '',
    guests,
  };
  s.households.unshift(h);
  saveStore(s);
  return { household: structuredClone(h) };
}

export async function submitHouseholdRsvp(household) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/rsvp/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(household),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save RSVP.');
    return data;
  }

  const s = loadStore();
  const idx = s.households.findIndex(
    (h) => h.inviteCode.toUpperCase() === household.inviteCode.toUpperCase()
  );
  if (idx === -1) throw new Error('Household not found.');

  const anyAttending = household.guests.some((g) =>
    Object.values(g.eventResponses || {}).includes('attending')
  );
  const updated = {
    ...household,
    rsvpStatus: anyAttending ? 'attending' : 'declined',
    companionPassCode:
      household.companionPassCode ||
      (anyAttending ? `SED-${Math.floor(1000 + Math.random() * 9000)}` : ''),
    updatedAt: new Date().toISOString(),
  };
  s.households[idx] = updated;
  saveStore(s);
  return { household: structuredClone(updated) };
}

export async function adminAuth(pin) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    return res.ok;
  }
  const s = loadStore();
  return String(pin) === String(s.adminPin);
}

export async function getAdminOverview(pin) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/admin/overview', {
      headers: { 'x-admin-pin': pin },
    });
    if (!res.ok) throw new Error('Could not load dashboard.');
    return res.json();
  }

  const s = loadStore();
  const households = s.households;
  const summary = {
    totalHouseholds: households.length,
    respondedHouseholds: households.filter((h) => h.rsvpStatus !== 'pending').length,
    attendingHouseholds: households.filter((h) => h.rsvpStatus === 'attending').length,
    declinedHouseholds: households.filter((h) => h.rsvpStatus === 'declined').length,
    pendingHouseholds: households.filter((h) => h.rsvpStatus === 'pending').length,
    totalInvitedGuests: 0,
    attendingGuests: 0,
    shuttleGuests: 0,
  };

  const eventStats = Object.fromEntries(
    s.events.map((e) => [
      e.id,
      { id: e.id, titleEn: e.titleEn, dayLabel: e.dayLabel, attending: 0, declined: 0, pending: 0 },
    ])
  );
  const entreeStats = Object.fromEntries(
    s.entrees.map((e) => [e.id, { id: e.id, name: e.name, count: 0 }])
  );
  const dietaryAlerts = [];
  const blessings = [];
  const songRequests = [];

  for (const h of households) {
    let hhAttending = 0;
    for (const g of h.guests) {
      summary.totalInvitedGuests += 1;
      const isAtt = Object.values(g.eventResponses || {}).includes('attending');
      if (isAtt) {
        summary.attendingGuests += 1;
        hhAttending += 1;
      }
      for (const evId of h.invitedEvents) {
        const st = g.eventResponses?.[evId] || 'pending';
        if (eventStats[evId]) eventStats[evId][st] = (eventStats[evId][st] || 0) + 1;
      }
      if (
        (g.eventResponses?.['dinner-speeches'] === 'attending' ||
          g.eventResponses?.['ceremony-banquet'] === 'attending') &&
        entreeStats[g.entreeId]
      ) {
        entreeStats[g.entreeId].count += 1;
      }
      if (isAtt && ((g.dietaryTags || []).length > 0 || g.allergyNotes)) {
        dietaryAlerts.push({
          guestName: g.fullName,
          householdName: h.householdName,
          tags: g.dietaryTags || [],
          notes: g.allergyNotes || '',
        });
      }
    }
    if (h.needsShuttle && hhAttending > 0) summary.shuttleGuests += hhAttending;
    if (h.blessingNote) {
      blessings.push({ householdName: h.householdName, note: h.blessingNote, updatedAt: h.updatedAt });
    }
    if (h.songRequest) {
      songRequests.push({ householdName: h.householdName, song: h.songRequest });
    }
  }

  return {
    summary,
    eventStats: Object.values(eventStats),
    entreeStats: Object.values(entreeStats),
    dietaryAlerts,
    blessings,
    songRequests,
    households: structuredClone(households),
  };
}

export async function adminAddHousehold(pin, payload) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/admin/households', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-pin': pin },
      body: JSON.stringify(payload),
    });
    const out = await res.json();
    if (!res.ok) throw new Error(out.error || 'Could not add household.');
    return out;
  }

  const s = loadStore();
  const validEvents =
    payload.invitedEvents?.length > 0
      ? payload.invitedEvents
      : s.events.filter((e) => e.defaultInvited).map((e) => e.id);

  const guests = payload.guestNames.map((name) => ({
    id: s.nextGuestId++,
    fullName: name,
    isPlusOne: false,
    isChild: false,
    entreeId: '',
    dietaryTags: [],
    allergyNotes: '',
    eventResponses: Object.fromEntries(validEvents.map((id) => [id, 'pending'])),
  }));
  if (payload.allowPlusOne) {
    guests.push({
      id: s.nextGuestId++,
      fullName: `Guest of ${payload.guestNames[0]}`,
      isPlusOne: true,
      isChild: false,
      entreeId: '',
      dietaryTags: [],
      allergyNotes: '',
      eventResponses: Object.fromEntries(validEvents.map((id) => [id, 'pending'])),
    });
  }
  const h = {
    id: s.nextHouseholdId++,
    inviteCode: (payload.inviteCode || '').trim().toUpperCase() || makeInviteCode(payload.householdName),
    householdName: payload.householdName.trim(),
    email: (payload.email || '').trim(),
    phone: '',
    invitedEvents: validEvents,
    allowPlusOne: Boolean(payload.allowPlusOne),
    rsvpStatus: 'pending',
    companionPassCode: '',
    arrivalDate: '',
    departureDate: '',
    lodging: '',
    needsShuttle: false,
    songRequest: '',
    blessingNote: '',
    updatedAt: '',
    guests,
  };
  s.households.unshift(h);
  saveStore(s);
  return { household: structuredClone(h) };
}

export async function adminDeleteHousehold(pin, id) {
  const m = await detectMode();
  if (m === 'server') {
    await fetch(`/api/admin/households/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pin': pin },
    });
    return;
  }
  const s = loadStore();
  s.households = s.households.filter((h) => h.id !== id);
  saveStore(s);
}

export async function adminUpdateWedding(pin, payload) {
  const m = await detectMode();
  if (m === 'server') {
    const res = await fetch('/api/admin/wedding', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-pin': pin },
      body: JSON.stringify(payload),
    });
    return res.ok;
  }
  const s = loadStore();
  s.wedding = { ...s.wedding, ...payload };
  if (payload.adminPin) s.adminPin = payload.adminPin;
  delete s.wedding.adminPin;
  delete s.wedding.newAdminPin;
  saveStore(s);
  return true;
}

export async function downloadAdminCsv(pin) {
  const m = await detectMode();
  if (m === 'server') {
    window.location.href = `/api/admin/export.csv?pin=${encodeURIComponent(pin)}`;
    return;
  }
  const s = loadStore();
  const entreeMap = Object.fromEntries(s.entrees.map((e) => [e.id, e.name]));
  const headers = [
    'Invite Code',
    'Household',
    'Guest Name',
    'Status',
    'Companion Pass',
    ...s.events.map((e) => e.titleEn),
    'Entree',
    'Dietary',
    'Lodging',
    'Shuttle',
    'Song Request',
    'Blessing',
  ];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(',')];
  for (const h of s.households) {
    for (const g of h.guests) {
      lines.push(
        [
          h.inviteCode,
          h.householdName,
          g.fullName,
          h.rsvpStatus,
          h.companionPassCode,
          ...s.events.map((e) =>
            h.invitedEvents.includes(e.id) ? g.eventResponses?.[e.id] || 'pending' : 'not invited'
          ),
          entreeMap[g.entreeId] || '',
          (g.dietaryTags || []).join('; '),
          h.lodging,
          h.needsShuttle ? 'Yes' : 'No',
          h.songRequest,
          h.blessingNote,
        ]
          .map(esc)
          .join(',')
      );
    }
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sedona-wedding-rsvps.csv';
  a.click();
  URL.revokeObjectURL(url);
}
