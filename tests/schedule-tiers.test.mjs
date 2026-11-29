import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildWeddingDayEvent } from '../src/lib/calendar.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbFile = path.join(__dirname, '..', 'data', 'sedona-rsvp.sqlite');
if (fs.existsSync(dbFile)) fs.unlinkSync(dbFile);

const { db, initDb, hydrateHousehold } = await import('../server/db.js');
initDb();

const allEvents = db.prepare('SELECT * FROM events ORDER BY sort_order ASC').all().map((e) => ({
  id: e.id,
  titleEn: e.title_en,
  timeLabel: e.time_label,
  venue: e.venue,
  defaultInvited: Boolean(e.default_invited),
}));

const wedding = {
  partnerOne: 'Tommy Tran',
  partnerTwo: 'Maxine Yang',
  weddingDateLabel: 'Saturday, October 17, 2026',
  venueName: 'Tlaquepaque Arts & Shopping Village',
  venueAddress: '336 State Route 179, Sedona, AZ 86336',
};

// 1. Chapel is restricted (not defaultInvited)
const chapelEvent = allEvents.find((e) => e.id === 'chapel');
assert.equal(chapelEvent.defaultInvited, false, 'Chapel must not be default-invited for general guests');

// 2. Chapel invitee (Family / Bridal Party): JADE26 & LOTUS26
const chapelHousehold = hydrateHousehold(
  db.prepare("SELECT * FROM households WHERE invite_code = 'JADE26'").get()
);
assert.ok(chapelHousehold.invitedEvents.includes('chapel'), 'JADE26 (Bridal Party) must include Chapel');
const chapelSchedule = allEvents.filter((e) => chapelHousehold.invitedEvents.includes(e.id));
assert.equal(chapelSchedule.length, 6, 'Chapel invitees should see all 6 schedule segments');
assert.equal(chapelSchedule[0].id, 'chapel', 'Chapel invitees start with Chapel at 3:30 PM');

const chapelCal = buildWeddingDayEvent(wedding, chapelSchedule, chapelHousehold);
assert.equal(chapelCal.startLocal, '20261017T153000', 'Chapel invitee calendar must start at 3:30 PM');
assert.ok(chapelCal.description.includes('3:30 PM'), 'Chapel calendar description notes 3:30 PM arrival');

// 3. Non-Chapel invitee (General Guest): SUNSET26 & MESA26
const generalHousehold = hydrateHousehold(
  db.prepare("SELECT * FROM households WHERE invite_code = 'SUNSET26'").get()
);
assert.equal(
  generalHousehold.invitedEvents.includes('chapel'),
  false,
  'SUNSET26 (General Guest) must NOT include Chapel'
);
const generalSchedule = allEvents.filter((e) => generalHousehold.invitedEvents.includes(e.id));
assert.equal(generalSchedule.length, 5, 'Non-Chapel invitees should see 5 schedule segments');
assert.equal(generalSchedule[0].id, 'cocktail', 'Non-Chapel invitees start with Cocktail Hour at 4:15 PM');

const generalCal = buildWeddingDayEvent(wedding, generalSchedule, generalHousehold);
assert.equal(generalCal.startLocal, '20261017T161500', 'Non-Chapel calendar must start at 4:15 PM');
assert.ok(!generalCal.description.includes('3:30 PM'), 'Non-Chapel calendar must not show 3:30 PM Chapel');

console.log('✓ All Chapel (3:30 PM) vs Non-Chapel (4:15 PM) schedule & calendar tier tests passed!');
