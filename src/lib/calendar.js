/**
 * 1-click calendar helpers (Google Calendar deep-link + Apple/Outlook .ics with VALARM reminder)
 * for both the RSVP Deadline Reminder and Tommy & Maxine's Wedding Day at Tlaquepaque.
 */

function parseHumanDateToYmd(label, fallbackYmd) {
  if (!label) return fallbackYmd;
  const parsed = new Date(label);
  if (Number.isNaN(parsed.getTime())) return fallbackYmd;
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, '0');
  const d = String(parsed.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function escapeIcs(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function triggerIcsDownload(filename, lines) {
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function isAppleDevice() {
  if (typeof navigator === 'undefined') return false;
  return /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent);
}

export function buildRsvpReminderEvent(wedding) {
  const ymd = parseHumanDateToYmd(wedding.rsvpDeadline, '20260815');
  const appUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://tranman100598.github.io/sedona-wedding-rsvp/';

  return {
    filename: 'rsvp-reminder-tommy-maxine.ics',
    title: `RSVP Deadline — ${wedding.partnerOne} & ${wedding.partnerTwo} Sedona Wedding`,
    startLocal: `${ymd}T100000`,
    endLocal: `${ymd}T103000`,
    tz: 'America/Phoenix',
    location: appUrl,
    description: [
      `Kindly RSVP for ${wedding.partnerOne} & ${wedding.partnerTwo}'s wedding celebration in Sedona, Arizona!`,
      `Wedding Day: ${wedding.weddingDateLabel} at ${wedding.venueName}.`,
      `RSVP & unlock your Sedona Wedding Hub: ${appUrl}`,
    ].join('\n'),
  };
}

export function buildWeddingDayEvent(wedding, events = [], household = null) {
  const ymd = parseHumanDateToYmd(wedding.weddingDateLabel, '20261017');
  const includesChapel = events.some((e) => e.id === 'chapel');
  const startLocal = includesChapel ? `${ymd}T153000` : `${ymd}T161500`;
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
    descParts.push('', 'Your Wedding Day Schedule:', ...scheduleLines);
  }
  descParts.push('', `Wedding App & Directions: ${appUrl}`);

  return {
    filename: includesChapel
      ? 'tommy-maxine-sedona-wedding-chapel.ics'
      : 'tommy-maxine-sedona-wedding-day.ics',
    title: `${wedding.partnerOne} & ${wedding.partnerTwo} — Sedona Wedding`,
    startLocal,
    endLocal: `${ymd}T223000`,
    tz: 'America/Phoenix',
    location: `${wedding.venueName}, ${wedding.venueAddress}`,
    description: descParts.join('\n'),
  };
}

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

export function downloadCalendarIcs(evt) {
  const uid = `${evt.filename}-${Date.now()}@sedona-wedding`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tommy & Maxine Sedona Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART;TZID=${evt.tz || 'America/Phoenix'}:${evt.startLocal}`,
    `DTEND;TZID=${evt.tz || 'America/Phoenix'}:${evt.endLocal}`,
    `SUMMARY:${escapeIcs(evt.title)}`,
    `LOCATION:${escapeIcs(evt.location)}`,
    `DESCRIPTION:${escapeIcs(evt.description)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(evt.title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  triggerIcsDownload(evt.filename, lines);
}

/**
 * 1-click smart add: opens native Apple Calendar (.ics) on iPhone/iPad/Mac,
 * or prefilled Google Calendar on Android/Windows/Linux.
 */
export function smartAddToCalendar(evt, provider = 'auto') {
  if (provider === 'ics' || (provider === 'auto' && isAppleDevice())) {
    downloadCalendarIcs(evt);
    return 'ics';
  }
  window.open(getGoogleCalendarUrl(evt), '_blank', 'noopener,noreferrer');
  return 'google';
}
