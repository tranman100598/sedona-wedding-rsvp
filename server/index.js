import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, initDb, hydrateHousehold } from './db.js';

initDb();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function generatePassCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SED-${num}`;
}

function generateInviteCode(baseName) {
  const cleaned = (baseName || 'GUEST')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 6);
  const suffix = Math.floor(10 + Math.random() * 89);
  return `${cleaned || 'SEDONA'}${suffix}`;
}

function requireAdminPin(req, res, next) {
  const pin = req.headers['x-admin-pin'] || req.query.pin || '';
  const settings = db.prepare('SELECT admin_pin FROM wedding_settings WHERE id = 1').get();
  if (!settings || String(pin) !== String(settings.admin_pin)) {
    return res.status(401).json({ error: 'Invalid host PIN' });
  }
  next();
}

// Public: Wedding configuration, events, and banquet menu
app.get('/api/wedding', (_req, res) => {
  const s = db.prepare('SELECT * FROM wedding_settings WHERE id = 1').get();
  const events = db.prepare('SELECT * FROM events ORDER BY sort_order ASC').all();
  const entrees = db.prepare('SELECT * FROM entrees ORDER BY sort_order ASC').all();

  res.json({
    wedding: {
      partnerOne: s.partner_one,
      partnerTwo: s.partner_two,
      monogram: s.monogram,
      weddingDateLabel: s.wedding_date_label,
      weddingIsoStart: s.wedding_iso_start,
      weddingIsoEnd: s.wedding_iso_end,
      rsvpDeadline: s.rsvp_deadline,
      locationLabel: s.location_label,
      venueName: s.venue_name,
      venueAddress: s.venue_address,
      storyHeading: s.story_heading,
      storyBody: s.story_body,
      allowOpenRsvp: Boolean(s.allow_open_rsvp),
    },
    events: events.map((e) => ({
      id: e.id,
      titleEn: e.title_en,
      titleVi: e.title_vi,
      titleZh: e.title_zh,
      dayLabel: e.day_label,
      timeLabel: e.time_label,
      venue: e.venue,
      attire: e.attire,
      description: e.description,
      illustration: e.illustration,
      defaultInvited: Boolean(e.default_invited),
    })),
    entrees: entrees.map((m) => ({
      id: m.id,
      name: m.name,
      subtitle: m.subtitle,
      tags: JSON.parse(m.tags || '[]'),
    })),
  });
});

// Public: Look up invited household by invite code or guest/household name
app.post('/api/rsvp/lookup', (req, res) => {
  const query = String(req.body?.query || '').trim();
  if (!query) {
    return res.status(400).json({ error: 'Please enter your name or invite code.' });
  }

  const upper = query.toUpperCase();
  const byCode = db
    .prepare('SELECT * FROM households WHERE UPPER(invite_code) = ?')
    .get(upper);
  if (byCode) {
    return res.json({ matches: [hydrateHousehold(byCode)] });
  }

  const like = `%${query.toLowerCase()}%`;
  const rows = db
    .prepare(
      `SELECT DISTINCT h.*
       FROM households h
       LEFT JOIN guests g ON g.household_id = h.id
       WHERE LOWER(h.household_name) LIKE ?
          OR LOWER(g.full_name) LIKE ?
          OR LOWER(h.email) LIKE ?
       ORDER BY h.household_name ASC
       LIMIT 8`
    )
    .all(like, like, like);

  return res.json({ matches: rows.map(hydrateHousehold) });
});

// Public: Fetch household directly by invite code (used for personalized URL links)
app.get('/api/rsvp/household/:inviteCode', (req, res) => {
  const code = String(req.params.inviteCode || '').trim().toUpperCase();
  const row = db.prepare('SELECT * FROM households WHERE UPPER(invite_code) = ?').get(code);
  if (!row) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }
  res.json({ household: hydrateHousehold(row) });
});

// Public: Self-register a household when allowOpenRsvp is enabled
app.post('/api/rsvp/open-register', (req, res) => {
  const settings = db.prepare('SELECT allow_open_rsvp FROM wedding_settings WHERE id = 1').get();
  if (!settings || !settings.allow_open_rsvp) {
    return res.status(403).json({ error: 'Open RSVP registration is currently closed.' });
  }

  const fullName = String(req.body?.fullName || '').trim();
  const email = String(req.body?.email || '').trim();
  const extraGuestName = String(req.body?.extraGuestName || '').trim();

  if (!fullName) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }

  const defaultEvents = db
    .prepare('SELECT id FROM events WHERE default_invited = 1 ORDER BY sort_order ASC')
    .all()
    .map((e) => e.id);

  let inviteCode = generateInviteCode(fullName);
  while (db.prepare('SELECT 1 FROM households WHERE invite_code = ?').get(inviteCode)) {
    inviteCode = generateInviteCode(fullName);
  }

  const householdName = extraGuestName ? `${fullName} & ${extraGuestName}` : fullName;
  const hId = db
    .prepare(
      `INSERT INTO households (invite_code, household_name, email, invited_events, allow_plus_one, rsvp_status)
       VALUES (?, ?, ?, ?, ?, 'pending')`
    )
    .run(inviteCode, householdName, email, JSON.stringify(defaultEvents), extraGuestName ? 1 : 0)
    .lastInsertRowid;

  const insertGuest = db.prepare(
    'INSERT INTO guests (household_id, full_name, is_plus_one, is_child) VALUES (?, ?, ?, 0)'
  );
  const insertResp = db.prepare(
    'INSERT INTO rsvp_event_responses (guest_id, event_id, status) VALUES (?, ?, ?)'
  );

  const g1 = insertGuest.run(hId, fullName, 0).lastInsertRowid;
  for (const evId of defaultEvents) insertResp.run(g1, evId, 'pending');

  if (extraGuestName) {
    const g2 = insertGuest.run(hId, extraGuestName, 1).lastInsertRowid;
    for (const evId of defaultEvents) insertResp.run(g2, evId, 'pending');
  }

  const row = db.prepare('SELECT * FROM households WHERE id = ?').get(hId);
  res.status(201).json({ household: hydrateHousehold(row) });
});

// Public: Submit or update household RSVP
app.post('/api/rsvp/submit', (req, res) => {
  const {
    inviteCode,
    email = '',
    phone = '',
    arrivalDate = '',
    departureDate = '',
    travelOriginType = 'out-of-state',
    departureAirport = '',
    arrivalAirport = 'PHX',
    flightBooked = false,
    flightDetails = '',
    rentalCarStatus = 'need',
    liquorPreferences = [],
    signatureCocktailVote = '',
    barNotes = '',
    lodging = '',
    needsShuttle = false,
    songRequest = '',
    blessingNote = '',
    guests = [],
  } = req.body || {};

  const existing = db
    .prepare('SELECT * FROM households WHERE UPPER(invite_code) = ?')
    .get(String(inviteCode || '').toUpperCase());

  if (!existing) {
    return res.status(404).json({ error: 'Household invitation not found.' });
  }

  const invitedEvents = JSON.parse(existing.invited_events || '[]');
  let anyAttending = false;

  const updateGuestStmt = db.prepare(
    `UPDATE guests
     SET full_name = ?, entree_id = ?, dietary_tags = ?, allergy_notes = ?
     WHERE id = ? AND household_id = ?`
  );

  const upsertRespStmt = db.prepare(
    `INSERT INTO rsvp_event_responses (guest_id, event_id, status)
     VALUES (?, ?, ?)
     ON CONFLICT(guest_id, event_id) DO UPDATE SET status = excluded.status`
  );

  for (const g of guests) {
    const cleanName = String(g.fullName || '').trim() || 'Guest';
    const tags = Array.isArray(g.dietaryTags) ? g.dietaryTags : [];
    updateGuestStmt.run(
      cleanName,
      String(g.entreeId || ''),
      JSON.stringify(tags),
      String(g.allergyNotes || '').trim(),
      g.id,
      existing.id
    );

    const responses = g.eventResponses || {};
    for (const eventId of invitedEvents) {
      const status = responses[eventId] === 'attending' ? 'attending' : 'declined';
      if (status === 'attending') anyAttending = true;
      upsertRespStmt.run(g.id, eventId, status);
    }
  }

  let passCode = existing.companion_pass_code;
  if (!passCode && anyAttending) {
    passCode = generatePassCode();
    while (db.prepare('SELECT 1 FROM households WHERE companion_pass_code = ?').get(passCode)) {
      passCode = generatePassCode();
    }
  }

  const overallStatus = anyAttending ? 'attending' : 'declined';
  const nowIso = new Date().toISOString();

  db.prepare(
    `UPDATE households
     SET email = ?, phone = ?, arrival_date = ?, departure_date = ?,
         travel_origin_type = ?, departure_airport = ?, arrival_airport = ?,
         flight_booked = ?, flight_details = ?, rental_car_status = ?,
         liquor_preferences = ?, signature_cocktail_vote = ?, bar_notes = ?,
         lodging = ?, needs_shuttle = ?, song_request = ?, blessing_note = ?,
         rsvp_status = ?, companion_pass_code = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    String(email).trim(),
    String(phone).trim(),
    String(arrivalDate).trim(),
    String(departureDate).trim(),
    String(travelOriginType || 'out-of-state').trim(),
    String(departureAirport).trim().toUpperCase(),
    String(arrivalAirport || 'PHX').trim().toUpperCase(),
    flightBooked ? 1 : 0,
    String(flightDetails).trim(),
    String(rentalCarStatus || 'need').trim(),
    JSON.stringify(Array.isArray(liquorPreferences) ? liquorPreferences : []),
    String(signatureCocktailVote).trim(),
    String(barNotes).trim(),
    String(lodging).trim(),
    needsShuttle ? 1 : 0,
    String(songRequest).trim(),
    String(blessingNote).trim(),
    overallStatus,
    passCode || '',
    nowIso,
    existing.id
  );

  const updated = db.prepare('SELECT * FROM households WHERE id = ?').get(existing.id);
  res.json({ household: hydrateHousehold(updated) });
});

// Bridge API for the future Web + iOS + Android Guest Companion App
app.get('/api/companion/pass/:passCode', (req, res) => {
  const code = String(req.params.passCode || '').trim().toUpperCase();
  const row = db
    .prepare('SELECT * FROM households WHERE UPPER(companion_pass_code) = ?')
    .get(code);
  if (!row) {
    return res.status(404).json({ error: 'Companion pass code not found.' });
  }
  const events = db.prepare('SELECT * FROM events ORDER BY sort_order ASC').all();
  res.json({
    household: hydrateHousehold(row),
    events,
  });
});

// Admin: Verify PIN
app.post('/api/admin/auth', (req, res) => {
  const pin = String(req.body?.pin || '');
  const settings = db.prepare('SELECT admin_pin FROM wedding_settings WHERE id = 1').get();
  if (!settings || pin !== String(settings.admin_pin)) {
    return res.status(401).json({ ok: false, error: 'Incorrect PIN.' });
  }
  res.json({ ok: true });
});

// Admin: Overview metrics, event headcounts, catering counts, allergies, blessings
app.get('/api/admin/overview', requireAdminPin, (_req, res) => {
  const householdRows = db.prepare('SELECT * FROM households ORDER BY id DESC').all();
  const households = householdRows.map(hydrateHousehold);
  const events = db.prepare('SELECT * FROM events ORDER BY sort_order ASC').all();
  const entrees = db.prepare('SELECT * FROM entrees ORDER BY sort_order ASC').all();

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
    events.map((e) => [
      e.id,
      { id: e.id, titleEn: e.title_en, dayLabel: e.day_label, attending: 0, declined: 0, pending: 0 },
    ])
  );

  const entreeStats = Object.fromEntries(
    entrees.map((m) => [m.id, { id: m.id, name: m.name, count: 0 }])
  );

  const dietaryAlerts = [];
  const blessings = [];
  const songRequests = [];

  for (const h of households) {
    let householdAttendingCount = 0;
    for (const g of h.guests) {
      summary.totalInvitedGuests += 1;
      const guestAttendingAny = Object.values(g.eventResponses).some((v) => v === 'attending');
      if (guestAttendingAny) {
        summary.attendingGuests += 1;
        householdAttendingCount += 1;
      }

      for (const evId of h.invitedEvents) {
        const st = g.eventResponses[evId] || 'pending';
        if (eventStats[evId]) {
          eventStats[evId][st] = (eventStats[evId][st] || 0) + 1;
        }
      }

      const attendingBanquet =
        g.eventResponses['dinner-speeches'] === 'attending' ||
        g.eventResponses['ceremony-banquet'] === 'attending';
      if (attendingBanquet && g.entreeId && entreeStats[g.entreeId]) {
        entreeStats[g.entreeId].count += 1;
      }

      if (guestAttendingAny && (g.dietaryTags.length > 0 || g.allergyNotes)) {
        dietaryAlerts.push({
          guestName: g.fullName,
          householdName: h.householdName,
          tags: g.dietaryTags,
          notes: g.allergyNotes,
        });
      }
    }

    if (h.needsShuttle && householdAttendingCount > 0) {
      summary.shuttleGuests += householdAttendingCount;
    }

    if (h.blessingNote) {
      blessings.push({
        householdName: h.householdName,
        note: h.blessingNote,
        updatedAt: h.updatedAt,
      });
    }

    if (h.songRequest) {
      songRequests.push({
        householdName: h.householdName,
        song: h.songRequest,
      });
    }
  }

  res.json({
    summary,
    eventStats: Object.values(eventStats),
    entreeStats: Object.values(entreeStats),
    dietaryAlerts,
    blessings,
    songRequests,
    households,
  });
});

// Admin: Add new household
app.post('/api/admin/households', requireAdminPin, (req, res) => {
  const {
    householdName,
    inviteCode,
    email = '',
    guestNames = [],
    allowPlusOne = false,
    invitedEvents = [],
  } = req.body || {};

  if (!String(householdName || '').trim()) {
    return res.status(400).json({ error: 'Household name is required.' });
  }

  const cleanGuests = (Array.isArray(guestNames) ? guestNames : [])
    .map((n) => String(n).trim())
    .filter(Boolean);

  if (cleanGuests.length === 0) {
    return res.status(400).json({ error: 'Add at least one guest name.' });
  }

  const validEvents =
    Array.isArray(invitedEvents) && invitedEvents.length > 0
      ? invitedEvents
      : db
          .prepare('SELECT id FROM events WHERE default_invited = 1 ORDER BY sort_order ASC')
          .all()
          .map((e) => e.id);

  let code = String(inviteCode || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '');
  if (!code) {
    code = generateInviteCode(householdName);
  }
  while (db.prepare('SELECT 1 FROM households WHERE UPPER(invite_code) = ?').get(code)) {
    code = generateInviteCode(householdName);
  }

  const hId = db
    .prepare(
      `INSERT INTO households (invite_code, household_name, email, invited_events, allow_plus_one, rsvp_status)
       VALUES (?, ?, ?, ?, ?, 'pending')`
    )
    .run(
      code,
      String(householdName).trim(),
      String(email).trim(),
      JSON.stringify(validEvents),
      allowPlusOne ? 1 : 0
    ).lastInsertRowid;

  const insertGuest = db.prepare(
    'INSERT INTO guests (household_id, full_name, is_plus_one, is_child) VALUES (?, ?, ?, 0)'
  );
  const insertResp = db.prepare(
    'INSERT INTO rsvp_event_responses (guest_id, event_id, status) VALUES (?, ?, ?)'
  );

  for (const name of cleanGuests) {
    const gid = insertGuest.run(hId, name, 0).lastInsertRowid;
    for (const evId of validEvents) insertResp.run(gid, evId, 'pending');
  }

  if (allowPlusOne) {
    const gid = insertGuest.run(hId, `Guest of ${cleanGuests[0]}`, 1).lastInsertRowid;
    for (const evId of validEvents) insertResp.run(gid, evId, 'pending');
  }

  const created = db.prepare('SELECT * FROM households WHERE id = ?').get(hId);
  res.status(201).json({ household: hydrateHousehold(created) });
});

// Admin: Delete household
app.delete('/api/admin/households/:id', requireAdminPin, (req, res) => {
  db.prepare('DELETE FROM households WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Admin: Update wedding settings
app.put('/api/admin/wedding', requireAdminPin, (req, res) => {
  const b = req.body || {};
  const current = db.prepare('SELECT * FROM wedding_settings WHERE id = 1').get();

  db.prepare(
    `UPDATE wedding_settings
     SET partner_one = ?, partner_two = ?, monogram = ?,
         wedding_date_label = ?, rsvp_deadline = ?, location_label = ?,
         venue_name = ?, venue_address = ?, story_heading = ?,
         story_body = ?, allow_open_rsvp = ?, admin_pin = ?
     WHERE id = 1`
  ).run(
    b.partnerOne ?? current.partner_one,
    b.partnerTwo ?? current.partner_two,
    b.monogram ?? current.monogram,
    b.weddingDateLabel ?? current.wedding_date_label,
    b.rsvpDeadline ?? current.rsvp_deadline,
    b.locationLabel ?? current.location_label,
    b.venueName ?? current.venue_name,
    b.venueAddress ?? current.venue_address,
    b.storyHeading ?? current.story_heading,
    b.storyBody ?? current.story_body,
    b.allowOpenRsvp === undefined ? current.allow_open_rsvp : b.allowOpenRsvp ? 1 : 0,
    b.adminPin && String(b.adminPin).trim() ? String(b.adminPin).trim() : current.admin_pin
  );

  res.json({ ok: true });
});

// Admin: Export full RSVP list as CSV
app.get('/api/admin/export.csv', requireAdminPin, (_req, res) => {
  const households = db
    .prepare('SELECT * FROM households ORDER BY household_name ASC')
    .all()
    .map(hydrateHousehold);
  const events = db.prepare('SELECT * FROM events ORDER BY sort_order ASC').all();
  const entreeMap = Object.fromEntries(
    db
      .prepare('SELECT id, name FROM entrees')
      .all()
      .map((m) => [m.id, m.name])
  );

  const headers = [
    'Invite Code',
    'Household',
    'Guest Name',
    'Plus One',
    'Overall Status',
    'Companion Pass',
    ...events.map((e) => e.title_en),
    'Entree',
    'Dietary Tags',
    'Allergy Notes',
    'Email',
    'Phone',
    'Arrival',
    'Departure',
    'Lodging',
    'Shuttle',
    'Song Request',
    'Blessing Note',
  ];

  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(',')];

  for (const h of households) {
    for (const g of h.guests) {
      const row = [
        h.inviteCode,
        h.householdName,
        g.fullName,
        g.isPlusOne ? 'Yes' : 'No',
        h.rsvpStatus,
        h.companionPassCode,
        ...events.map((e) =>
          h.invitedEvents.includes(e.id) ? g.eventResponses[e.id] || 'pending' : 'not invited'
        ),
        entreeMap[g.entreeId] || '',
        g.dietaryTags.join('; '),
        g.allergyNotes,
        h.email,
        h.phone,
        h.arrivalDate,
        h.departureDate,
        h.lodging,
        h.needsShuttle ? 'Yes' : 'No',
        h.songRequest,
        h.blessingNote,
      ];
      lines.push(row.map(esc).join(','));
    }
  }

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sedona-wedding-rsvps.csv"');
  res.send(lines.join('\n'));
});

// Serve built frontend in production / single-server mode
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Sedona RSVP server listening on http://localhost:${PORT}`);
});
