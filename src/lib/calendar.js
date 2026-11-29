/**
 * Zero-download 1-click Calendar deep-link builders for browser, iPhone & Android:
 * - Google Calendar (works directly in-browser & opens Google Calendar app on iOS/Android)
 * - Outlook Web / App compose deep-link (direct prefilled event composer, zero download)
 * - Apple Calendar (opens hosted HTTPS .ics inline without download attribute so iOS Safari launches native Calendar sheet)
 */

function parseHumanDateToParts(label, fallback = { y: 2026, m: 10, d: 17 }) {
  if (!label) return fallback;
  const parsed = new Date(label);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return {
    y: parsed.getFullYear(),
    m: parsed.getMonth() + 1,
    d: parsed.getDate(),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

/**
 * Arizona (America/Phoenix) is UTC-7 year-round (no Daylight Saving Time).
 * Converts AZ local date+time to clean UTC ISO (for Outlook) & compact local (for Google).
 */
function azToUtcIso({ y, m, d }, hour24, minute = 0) {
  const utcMs = Date.UTC(y, m - 1, d, hour24 + 7, minute, 0);
  const dt = new Date(utcMs);
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}:${pad(dt.getUTCMinutes())}:00Z`;
}

function azCompact({ y, m, d }, hour24, minute = 0) {
  return `${y}${pad(m)}${pad(d)}T${pad(hour24)}${pad(minute)}00`;
}

export function buildRsvpReminderEvent(wedding) {
  const parts = parseHumanDateToParts(wedding.rsvpDeadline, { y: 2026, m: 8, d: 15 });
  const appUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://tranman100598.github.io/sedona-wedding-rsvp/';

  return {
    hostedIcsPath: './calendar/rsvp-reminder.ics',
    title: `RSVP Deadline — ${wedding.partnerOne} & ${wedding.partnerTwo} Sedona Wedding`,
    startLocal: azCompact(parts, 10, 0),
    endLocal: azCompact(parts, 10, 30),
    startUtcIso: azToUtcIso(parts, 10, 0),
    endUtcIso: azToUtcIso(parts, 10, 30),
    tz: 'America/Phoenix',
    location: appUrl,
    description: [
      `Kindly RSVP for ${wedding.partnerOne} & ${wedding.partnerTwo}'s wedding celebration in Sedona, Arizona!`,
      `Wedding Day: ${wedding.weddingDateLabel} at ${wedding.venueName}.`,
      `Tap to RSVP & unlock your Sedona Hub: ${appUrl}`,
    ].join('\n'),
  };
}

export function buildWeddingDayEvent(wedding, events = [], household = null) {
  const parts = parseHumanDateToParts(wedding.weddingDateLabel, { y: 2026, m: 10, d: 17 });
  const includesChapel = events.some((e) => e.id === 'chapel');
  const startHour = includesChapel ? 15 : 16;
  const startMin = includesChapel ? 30 : 15;

  const arrivalNote = includesChapel
    ? 'Arrival: 3:30 PM at Tlaquepaque Chapel (Family & Bridal Party)'
    : 'Arrival: 4:15 PM at Patio de las Campanas (Cocktail Hour)';

  const scheduleLines = events.map(
    (e) => `• ${e.timeLabel} — ${e.titleEn} (${e.venue.replace(', Tlaquepaque', '')})`
  );
  const appUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://tranman100598.github.io/sedona-wedding-rsvp/';

  const descParts = [
    `${wedding.partnerOne} & ${wedding.partnerTwo}'s Official Wedding Celebration at ${wedding.venueName}!`,
    arrivalNote,
  ];
  if (household?.companionPassCode) {
    descParts.push(`Your Sedona Hub Pass: ${household.companionPassCode}`);
  }
  if (scheduleLines.length > 0) {
    descParts.push('', 'Your Wedding Day Schedule (AZ Time):', ...scheduleLines);
  }
  descParts.push('', `Wedding App & Directions: ${appUrl}`);

  return {
    hostedIcsPath: includesChapel
      ? './calendar/wedding-day-chapel.ics'
      : './calendar/wedding-day.ics',
    title: `${wedding.partnerOne} & ${wedding.partnerTwo} — Sedona Wedding`,
    startLocal: azCompact(parts, startHour, startMin),
    endLocal: azCompact(parts, 22, 30),
    startUtcIso: azToUtcIso(parts, startHour, startMin),
    endUtcIso: azToUtcIso(parts, 22, 30),
    tz: 'America/Phoenix',
    location: `${wedding.venueName}, ${wedding.venueAddress}`,
    description: descParts.join('\n'),
  };
}

/** Opens Google Calendar prefilled event form directly in browser or iOS/Android app — zero download */
export function getGoogleCalendarUrl(evt) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: evt.title,
    dates: `${evt.startLocal}/${evt.endLocal}`,
    ctz: evt.tz || 'America/Phoenix',
    location: evt.location,
    details: evt.description,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Opens Outlook Calendar prefilled compose form directly in browser or app — zero download */
export function getOutlookCalendarUrl(evt) {
  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: evt.title,
    startdt: evt.startUtcIso,
    enddt: evt.endUtcIso,
    location: evt.location,
    body: evt.description,
  });
  return `https://outlook.live.com/calendar/deeplink/compose?${params.toString()}`;
}

/** Direct hosted URL to .ics (no download attribute) so iOS Safari opens Apple Calendar sheet inline */
export function getAppleCalendarUrl(evt) {
  return evt.hostedIcsPath;
}
