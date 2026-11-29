import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'sedona-rsvp.sqlite');
export const db = new DatabaseSync(dbPath);

db.exec('PRAGMA foreign_keys = ON;');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS wedding_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      partner_one TEXT NOT NULL,
      partner_two TEXT NOT NULL,
      monogram TEXT NOT NULL,
      wedding_date_label TEXT NOT NULL,
      wedding_iso_start TEXT NOT NULL,
      wedding_iso_end TEXT NOT NULL,
      rsvp_deadline TEXT NOT NULL,
      location_label TEXT NOT NULL,
      venue_name TEXT NOT NULL,
      venue_address TEXT NOT NULL,
      story_heading TEXT NOT NULL,
      story_body TEXT NOT NULL,
      admin_pin TEXT NOT NULL DEFAULT '8888',
      allow_open_rsvp INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL,
      title_en TEXT NOT NULL,
      title_vi TEXT NOT NULL,
      title_zh TEXT NOT NULL,
      day_label TEXT NOT NULL,
      time_label TEXT NOT NULL,
      venue TEXT NOT NULL,
      attire TEXT NOT NULL,
      description TEXT NOT NULL,
      illustration TEXT NOT NULL,
      default_invited INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS entrees (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      tags TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS households (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invite_code TEXT NOT NULL UNIQUE,
      household_name TEXT NOT NULL,
      email TEXT DEFAULT '',
      phone TEXT DEFAULT '',
      invited_events TEXT NOT NULL,
      allow_plus_one INTEGER NOT NULL DEFAULT 0,
      rsvp_status TEXT NOT NULL DEFAULT 'pending',
      companion_pass_code TEXT DEFAULT '',
      arrival_date TEXT DEFAULT '',
      departure_date TEXT DEFAULT '',
      travel_origin_type TEXT DEFAULT 'out-of-state',
      departure_airport TEXT DEFAULT '',
      arrival_airport TEXT DEFAULT 'PHX',
      flight_booked INTEGER NOT NULL DEFAULT 0,
      flight_details TEXT DEFAULT '',
      rental_car_status TEXT DEFAULT 'need',
      liquor_preferences TEXT DEFAULT '[]',
      signature_cocktail_vote TEXT DEFAULT '',
      bar_notes TEXT DEFAULT '',
      lodging TEXT DEFAULT '',
      needs_shuttle INTEGER NOT NULL DEFAULT 0,
      song_request TEXT DEFAULT '',
      blessing_note TEXT DEFAULT '',
      updated_at TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS guests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      household_id INTEGER NOT NULL,
      full_name TEXT NOT NULL,
      is_plus_one INTEGER NOT NULL DEFAULT 0,
      is_child INTEGER NOT NULL DEFAULT 0,
      entree_id TEXT DEFAULT '',
      dietary_tags TEXT DEFAULT '[]',
      allergy_notes TEXT DEFAULT '',
      FOREIGN KEY (household_id) REFERENCES households(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS rsvp_event_responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guest_id INTEGER NOT NULL,
      event_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      UNIQUE(guest_id, event_id),
      FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE CASCADE,
      FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
    );
  `);

  // Safe migrations for existing databases
  const cols = new Set(db.prepare('PRAGMA table_info(households)').all().map((c) => c.name));
  const extraCols = [
    ['travel_origin_type', "TEXT DEFAULT 'out-of-state'"],
    ['departure_airport', "TEXT DEFAULT ''"],
    ['arrival_airport', "TEXT DEFAULT 'PHX'"],
    ['flight_booked', 'INTEGER NOT NULL DEFAULT 0'],
    ['flight_details', "TEXT DEFAULT ''"],
    ['rental_car_status', "TEXT DEFAULT 'need'"],
    ['liquor_preferences', "TEXT DEFAULT '[]'"],
    ['signature_cocktail_vote', "TEXT DEFAULT ''"],
    ['bar_notes', "TEXT DEFAULT ''"],
  ];
  for (const [colName, colDef] of extraCols) {
    if (!cols.has(colName)) {
      db.exec(`ALTER TABLE households ADD COLUMN ${colName} ${colDef}`);
    }
  }

  const existing = db.prepare('SELECT COUNT(*) as count FROM wedding_settings').get();
  if (existing.count === 0) {
    seedDatabase();
  }
}

function seedDatabase() {
  db.prepare(`
    INSERT INTO wedding_settings (
      id, partner_one, partner_two, monogram,
      wedding_date_label, wedding_iso_start, wedding_iso_end,
      rsvp_deadline, location_label, venue_name, venue_address,
      story_heading, story_body, admin_pin, allow_open_rsvp
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    1,
    'Tommy Tran',
    'Maxine Yang',
    'T & M',
    'Saturday, October 17, 2026',
    '2026-10-16',
    '2026-10-18',
    'August 15, 2026',
    'Sedona, Arizona',
    'Tlaquepaque Arts & Shopping Village',
    '336 State Route 179, Sedona, AZ 86336',
    'Already Married, Finally Celebrating With Everyone We Love',
    'We made it official quietly, and now we are gathering our families and closest friends among the sycamore courtyards and red rocks of Tlaquepaque in Sedona — a celebration where desert warmth meets our Vietnamese and Taiwanese roots.',
    '8888',
    1
  );

  const insertEvent = db.prepare(`
    INSERT INTO events (
      id, sort_order, title_en, title_vi, title_zh,
      day_label, time_label, venue, attire, description, illustration, default_invited
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const events = [
    [
      'chapel',
      1,
      'Chapel Gathering (Family & Bridal Party)',
      'Nghi Lễ Nhà Nguyện (Gia Đình & Phù Dâu/Rể)',
      '教堂祝福儀式（親友與伴郎伴娘）',
      'Saturday, Oct 17',
      '3:30 PM – 4:15 PM',
      'Tlaquepaque Chapel',
      'Desert Formal / Áo Dài / Qipao',
      'An intimate gathering inside Tlaquepaque’s historic stone chapel for our families, bridesmaids, and groomsmen before welcoming all guests at cocktail hour.',
      'chapel',
      0,
    ],
    [
      'cocktail',
      2,
      'Cocktail Hour',
      'Tiệc Cocktail Khai Vị',
      '戶外雞尾酒時光',
      'Saturday, Oct 17',
      '4:15 PM – 5:15 PM',
      'Patio de las Campanas, Tlaquepaque',
      'Desert Formal',
      'Mingle beneath the sycamores with signature Vietnamese-Taiwanese cocktails, boba mocktails, passed bites, and live Cocktail Hour Trivia & Bingo.',
      'cocktail',
      1,
    ],
    [
      'ceremony',
      3,
      'Courtyard Ceremony',
      'Lễ Tuyên Thệ Chính Thức',
      '紅岩庭園證婚儀式',
      'Saturday, Oct 17',
      '5:15 PM – 6:00 PM',
      'Patio del Norte, Tlaquepaque',
      'Desert Formal (Terracotta, Sage, Gold or Black)',
      'Our official wedding ceremony and vow celebration framed by Tlaquepaque’s stone arches as golden hour glows across Sedona.',
      'ceremony',
      1,
    ],
    [
      'dinner-speeches',
      4,
      'Dinner Service & Speeches',
      'Tiệc Tối & Phát Biểu Chúc Mừng',
      '晚宴與親友致詞',
      'Saturday, Oct 17',
      '6:00 PM – 8:00 PM',
      'Patio del Norte, Tlaquepaque',
      'Desert Formal',
      'Plated Vietnamese-Taiwanese × desert dinner service beneath warm lanterns, with heartfelt family speeches and celebratory toasts (Chúc Sức Khỏe · 乾杯!) woven throughout dinner.',
      'dinner',
      1,
    ],
    [
      'dance',
      5,
      'Dancing Under the Lanterns',
      'Khiêu Vũ Dưới Ánh Đèn Lồng',
      '星空舞會',
      'Saturday, Oct 17',
      '8:00 PM – 10:00 PM',
      'Patio del Norte, Tlaquepaque',
      'Bring Dancing Shoes',
      'First dances, open bar, late-night snacks, and a packed dance floor powered by your live song requests under the Sedona night sky.',
      'dance',
      1,
    ],
    [
      'sparkler-farewell',
      6,
      'Sparkler Farewell Send-Off',
      'Tiễn Biệt Pháo Hoa Sáng',
      '仙女棒歡送儀式',
      'Saturday, Oct 17',
      '10:00 PM – 10:30 PM',
      'Tlaquepaque Main Archway',
      'Grab a Sparkler!',
      'Line the cobblestone archway with glowing sparklers to send Tommy & Maxine off in true Sedona starlight magic!',
      'sparklers',
      1,
    ],
  ];

  for (const e of events) insertEvent.run(...e);

  const insertEntree = db.prepare(`
    INSERT INTO entrees (id, sort_order, name, subtitle, tags) VALUES (?, ?, ?, ?, ?)
  `);

  const entrees = [
    [
      'short-rib',
      1,
      'Lemongrass & Five-Spice Braised Short Rib',
      'Charred scallion mash, pickled lotus stem, tamarind-shallot jus',
      JSON.stringify(['Gluten-Free', 'Signature']),
    ],
    [
      'sea-bass',
      2,
      'Steamed Ginger-Oolong Chilean Sea Bass',
      'Baby bok choy, crispy ginger threads, toasted sesame jasmine rice',
      JSON.stringify(['Pescatarian', 'Dairy-Free']),
    ],
    [
      'lotus-claypot',
      3,
      'Golden Tofu & Lotus Root Claypot',
      'King oyster mushrooms, roasted desert squash, aromatic herb broth',
      JSON.stringify(['Vegan', 'Gluten-Free']),
    ],
    [
      'kids-bowl',
      4,
      'Little Traveler Noodle Bowl (Kids)',
      'Warm buttered rice noodles, tender honey-soy chicken, fresh fruit',
      JSON.stringify(['Kids Menu']),
    ],
  ];

  for (const m of entrees) insertEntree.run(...m);

  const allEvents = JSON.stringify([
    'chapel',
    'cocktail',
    'ceremony',
    'dinner-speeches',
    'dance',
    'sparkler-farewell',
  ]);
  const mainEvents = JSON.stringify([
    'cocktail',
    'ceremony',
    'dinner-speeches',
    'dance',
    'sparkler-farewell',
  ]);

  const insertHousehold = db.prepare(`
    INSERT INTO households (
      invite_code, household_name, email, phone, invited_events,
      allow_plus_one, rsvp_status, companion_pass_code,
      arrival_date, departure_date, lodging, needs_shuttle,
      song_request, blessing_note, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertGuest = db.prepare(`
    INSERT INTO guests (household_id, full_name, is_plus_one, is_child, entree_id, dietary_tags, allergy_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertResp = db.prepare(`
    INSERT INTO rsvp_event_responses (guest_id, event_id, status) VALUES (?, ?, ?)
  `);

  // Household 1: Pending family invited to ALL 4 events (including Tea Ceremony)
  const h1 = insertHousehold.run(
    'LOTUS26',
    'The Nguyen Family',
    'linh.nguyen@example.com',
    '',
    allEvents,
    0,
    'pending',
    '',
    '',
    '',
    '',
    0,
    '',
    '',
    ''
  ).lastInsertRowid;
  for (const name of ['Linh Nguyen', 'Tuan Nguyen', 'Mai Nguyen']) {
    const gid = insertGuest.run(h1, name, 0, name === 'Mai Nguyen' ? 1 : 0, '', '[]', '').lastInsertRowid;
    for (const ev of JSON.parse(allEvents)) insertResp.run(gid, ev, 'pending');
  }

  // Household 2: Pending family (Taiwanese side) invited to ALL 4 events
  const h2 = insertHousehold.run(
    'OOLONG26',
    'The Chen-Lin Household',
    'wei.chen@example.com',
    '',
    allEvents,
    0,
    'pending',
    '',
    '',
    '',
    '',
    0,
    '',
    '',
    ''
  ).lastInsertRowid;
  for (const name of ['Wei-Ting Chen', 'Shu-Fen Lin']) {
    const gid = insertGuest.run(h2, name, 0, 0, '', '[]', '').lastInsertRowid;
    for (const ev of JSON.parse(allEvents)) insertResp.run(gid, ev, 'pending');
  }

  // Household 3: Pending friend with a Plus-One (3 main events)
  const h3 = insertHousehold.run(
    'MESA26',
    'Alex Tran & Guest',
    'alex.tran@example.com',
    '',
    mainEvents,
    1,
    'pending',
    '',
    '',
    '',
    '',
    0,
    '',
    '',
    ''
  ).lastInsertRowid;
  const g3a = insertGuest.run(h3, 'Alex Tran', 0, 0, '', '[]', '').lastInsertRowid;
  const g3b = insertGuest.run(h3, 'Guest of Alex Tran', 1, 0, '', '[]', '').lastInsertRowid;
  for (const gid of [g3a, g3b]) {
    for (const ev of JSON.parse(mainEvents)) insertResp.run(gid, ev, 'pending');
  }

  // Household 4: Already confirmed friends (so Admin Studio immediately shows rich live data!)
  const h4 = insertHousehold.run(
    'SUNSET26',
    'Hannah Wu & Jordan Reyes',
    'hannah.wu@example.com',
    '(480) 555-0194',
    mainEvents,
    0,
    'attending',
    'SED-4821',
    '2026-10-16',
    '2026-10-19',
    "L'Auberge de Sedona",
    1,
    'September — Earth, Wind & Fire',
    'So thrilled to finally celebrate you two under the Sedona stars! Chúc trăm năm hạnh phúc & 百年好合!',
    '2026-11-20T18:30:00.000Z'
  ).lastInsertRowid;
  const g4a = insertGuest.run(
    h4,
    'Hannah Wu',
    0,
    0,
    'sea-bass',
    JSON.stringify(['Shellfish Allergy']),
    'No shrimp or crab please'
  ).lastInsertRowid;
  const g4b = insertGuest.run(
    h4,
    'Jordan Reyes',
    0,
    0,
    'short-rib',
    JSON.stringify([]),
    ''
  ).lastInsertRowid;
  for (const gid of [g4a, g4b]) {
    for (const ev of JSON.parse(mainEvents)) insertResp.run(gid, ev, 'attending');
  }

  // Household 5: Confirmed family member
  const h5 = insertHousehold.run(
    'JADE26',
    'Kevin & Chloe Pham',
    'kevin.pham@example.com',
    '(650) 555-0148',
    allEvents,
    0,
    'attending',
    'SED-7319',
    '2026-10-15',
    '2026-10-18',
    'Enchantment Resort',
    1,
    'Beyond — Leon Bridges',
    'Cannot wait for the morning tea ceremony and boba in the desert!',
    '2026-11-22T21:15:00.000Z'
  ).lastInsertRowid;
  const g5a = insertGuest.run(h5, 'Kevin Pham', 0, 0, 'short-rib', JSON.stringify([]), '').lastInsertRowid;
  const g5b = insertGuest.run(
    h5,
    'Chloe Pham',
    0,
    0,
    'lotus-claypot',
    JSON.stringify(['Vegan']),
    ''
  ).lastInsertRowid;
  for (const gid of [g5a, g5b]) {
    for (const ev of JSON.parse(allEvents)) insertResp.run(gid, ev, 'attending');
  }
}

export function hydrateHousehold(householdRow) {
  if (!householdRow) return null;
  const guests = db
    .prepare('SELECT * FROM guests WHERE household_id = ? ORDER BY is_plus_one ASC, id ASC')
    .all(householdRow.id);

  const respStmt = db.prepare('SELECT event_id, status FROM rsvp_event_responses WHERE guest_id = ?');

  return {
    id: householdRow.id,
    inviteCode: householdRow.invite_code,
    householdName: householdRow.household_name,
    email: householdRow.email || '',
    phone: householdRow.phone || '',
    invitedEvents: JSON.parse(householdRow.invited_events || '[]'),
    allowPlusOne: Boolean(householdRow.allow_plus_one),
    rsvpStatus: householdRow.rsvp_status,
    companionPassCode: householdRow.companion_pass_code || '',
    arrivalDate: householdRow.arrival_date || '',
    departureDate: householdRow.departure_date || '',
    travelOriginType: householdRow.travel_origin_type || 'out-of-state',
    departureAirport: householdRow.departure_airport || '',
    arrivalAirport: householdRow.arrival_airport || 'PHX',
    flightBooked: Boolean(householdRow.flight_booked),
    flightDetails: householdRow.flight_details || '',
    rentalCarStatus: householdRow.rental_car_status || 'need',
    liquorPreferences: JSON.parse(householdRow.liquor_preferences || '[]'),
    signatureCocktailVote: householdRow.signature_cocktail_vote || '',
    barNotes: householdRow.bar_notes || '',
    lodging: householdRow.lodging || '',
    needsShuttle: Boolean(householdRow.needs_shuttle),
    songRequest: householdRow.song_request || '',
    blessingNote: householdRow.blessing_note || '',
    updatedAt: householdRow.updated_at || '',
    guests: guests.map((g) => {
      const responses = {};
      for (const r of respStmt.all(g.id)) {
        responses[r.event_id] = r.status;
      }
      return {
        id: g.id,
        fullName: g.full_name,
        isPlusOne: Boolean(g.is_plus_one),
        isChild: Boolean(g.is_child),
        entreeId: g.entree_id || '',
        dietaryTags: JSON.parse(g.dietary_tags || '[]'),
        allergyNotes: g.allergy_notes || '',
        eventResponses: responses,
      };
    }),
  };
}
