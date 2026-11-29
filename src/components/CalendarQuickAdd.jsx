import React from 'react';
import {
  buildRsvpReminderEvent,
  buildWeddingDayEvent,
  getGoogleCalendarUrl,
  getOutlookCalendarUrl,
  getAppleCalendarUrl,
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
 * Zero-download 1-click Calendar buttons for Browser, iPhone & Android:
 * Primary 1-tap opens prefilled Google Calendar directly (never downloads a file!),
 * with 1-tap Apple Calendar (inline native sheet on iOS Safari) & Outlook Compose links right underneath.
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

  return (
    <div className={`cal-strip ${compact ? 'compact' : ''}`}>
      {showWeddingDay && (
        <div className="cal-action-group">
          <a
            href={getGoogleCalendarUrl(weddingEvt)}
            target="_blank"
            rel="noopener noreferrer"
            className="cal-main-btn"
            onClick={() => onNotify?.('Opening prefilled Wedding Day in Calendar')}
          >
            <CalendarIcon />
            <span>Add Wedding Day to Calendar ↗</span>
          </a>
          <div className="cal-sub-links">
            <a
              href={getGoogleCalendarUrl(weddingEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Google
            </a>
            <span>·</span>
            <a
              href={getAppleCalendarUrl(weddingEvt)}
              className="cal-alt-link"
              onClick={() => onNotify?.('Opening Wedding Day in Apple Calendar')}
            >
              Apple Calendar
            </a>
            <span>·</span>
            <a
              href={getOutlookCalendarUrl(weddingEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Outlook
            </a>
          </div>
        </div>
      )}

      {showRsvpReminder && (
        <div className="cal-action-group">
          <a
            href={getGoogleCalendarUrl(rsvpEvt)}
            target="_blank"
            rel="noopener noreferrer"
            className="cal-main-btn secondary"
            onClick={() => onNotify?.('Opening prefilled RSVP Reminder in Calendar')}
          >
            <CalendarIcon />
            <span>Set RSVP Reminder ({wedding.rsvpDeadline}) ↗</span>
          </a>
          <div className="cal-sub-links">
            <a
              href={getGoogleCalendarUrl(rsvpEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Google
            </a>
            <span>·</span>
            <a
              href={getAppleCalendarUrl(rsvpEvt)}
              className="cal-alt-link"
              onClick={() => onNotify?.('Opening RSVP Reminder in Apple Calendar')}
            >
              Apple Calendar
            </a>
            <span>·</span>
            <a
              href={getOutlookCalendarUrl(rsvpEvt)}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-alt-link"
            >
              Outlook
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
