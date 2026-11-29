import React from 'react';
import {
  buildRsvpReminderEvent,
  buildWeddingDayEvent,
  smartAddToCalendar,
  getGoogleCalendarUrl,
  downloadCalendarIcs,
} from '../lib/calendar.js';

function CalendarIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <line x1="12" y1="13.5" x2="12" y2="17.5" />
      <line x1="10" y1="15.5" x2="14" y2="15.5" />
    </svg>
  );
}

/**
 * Compact 1-click calendar strip for adding the RSVP Deadline and/or Wedding Day.
 */
export function CalendarQuickAdd({
  wedding,
  events = [],
  household = null,
  showRsvpReminder = true,
  showWeddingDay = true,
  compact = false,
  onNotify,
}) {
  const rsvpEvt = buildRsvpReminderEvent(wedding);
  const weddingEvt = buildWeddingDayEvent(wedding, events, household);

  function handleSmartClick(evt, label) {
    const used = smartAddToCalendar(evt, 'auto');
    onNotify?.(
      used === 'ics'
        ? `Opening ${label} in Calendar (.ics)`
        : `Opening ${label} in Google Calendar`
    );
  }

  return (
    <div className={`cal-strip ${compact ? 'compact' : ''}`}>
      {showWeddingDay && (
        <div className="cal-action-group">
          <button
            type="button"
            className="cal-main-btn"
            onClick={() => handleSmartClick(weddingEvt, 'Wedding Day')}
          >
            <CalendarIcon />
            <span>Add Wedding Day to Calendar</span>
          </button>
          <div className="cal-sub-links">
            <button
              type="button"
              className="cal-alt-link"
              onClick={() => {
                downloadCalendarIcs(weddingEvt);
                onNotify?.('Downloaded Wedding Day (.ics)');
              }}
            >
              Apple / Outlook
            </button>
            <span>·</span>
            <a
              href={getGoogleCalendarUrl(weddingEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Google
            </a>
          </div>
        </div>
      )}

      {showRsvpReminder && (
        <div className="cal-action-group">
          <button
            type="button"
            className="cal-main-btn secondary"
            onClick={() => handleSmartClick(rsvpEvt, 'RSVP Reminder')}
          >
            <CalendarIcon />
            <span>Set RSVP Reminder ({wedding.rsvpDeadline})</span>
          </button>
          <div className="cal-sub-links">
            <button
              type="button"
              className="cal-alt-link"
              onClick={() => {
                downloadCalendarIcs(rsvpEvt);
                onNotify?.('Downloaded RSVP Reminder (.ics)');
              }}
            >
              Apple / Outlook
            </button>
            <span>·</span>
            <a
              href={getGoogleCalendarUrl(rsvpEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Google
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
