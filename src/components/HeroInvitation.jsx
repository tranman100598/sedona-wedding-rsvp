import React from 'react';
import {
  SedonaRedRocksArt,
  DoubleHappinessSeal,
  CornerLattice,
} from './Illustrations.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';

export function HeroInvitation({ wedding, events = [], copy, onJumpTo, onNotify, onReplayEntrance }) {
  return (
    <section id="invitation" className="hero-section" style={{ paddingBottom: 14 }}>
      <div className="container">
        <article className="stationery-card hero-compact anim-fade-up">
          <div className="stationery-inner-frame">
            <CornerLattice className="corner-ornament corner-tl" />
            <CornerLattice className="corner-ornament corner-tr" />
            <CornerLattice className="corner-ornament corner-bl" />
            <CornerLattice className="corner-ornament corner-br" />

            <div className="hero-seal-row" style={{ gap: 10, marginBottom: 10 }}>
              <DoubleHappinessSeal size={44} />
              <p className="kicker">{copy.ceremonialKicker}</p>
            </div>

            <h1 className="hero-couple-names">
              {wedding.partnerOne}
              <span className="hero-ampersand">&amp;</span>
              {wedding.partnerTwo}
            </h1>

            <p className="hero-subtitle" style={{ marginBottom: 16 }}>
              {copy.heroSubtitle}
            </p>

            <div className="hero-art-wrap" style={{ maxWidth: 560, marginBottom: 16 }}>
              <SedonaRedRocksArt className="hero-art-svg" />
            </div>

            <div className="hero-meta-strip" style={{ padding: '12px 0', marginBottom: 18 }}>
              <div className="meta-item">
                <span className="meta-label">Date</span>
                <span className="meta-value">{wedding.weddingDateLabel}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Venue</span>
                <span className="meta-value">{wedding.venueName}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">RSVP By</span>
                <span className="meta-value">{wedding.rsvpDeadline}</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                id="hero-rsvp-btn"
                type="button"
                className="btn btn-primary btn-shimmer"
                onClick={() => onJumpTo('rsvp')}
              >
                {copy.ctaRsvp} ↓
              </button>
              <button
                id="hero-schedule-btn"
                type="button"
                className="btn btn-secondary"
                onClick={() => onJumpTo('planning-basics')}
              >
                Quick Planning Info
              </button>
            </div>

            {onReplayEntrance && (
              <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
                <button
                  id="hero-replay-entrance-btn"
                  type="button"
                  className="replay-entrance-btn"
                  onClick={onReplayEntrance}
                >
                  ✦ Replay Envelope &amp; Venue Entrance
                </button>
              </div>
            )}

            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
              <CalendarQuickAdd
                wedding={wedding}
                events={events.filter((ev) => ev.defaultInvited !== false)}
                showWeddingDay
                showRsvpReminder
                compact
                onNotify={onNotify}
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
