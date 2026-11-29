import React from 'react';
import { LotusPlumDivider } from './Illustrations.jsx';

/**
 * Compact, scannable pre-RSVP planning essentials.
 * Public schedule starts at 4:15 PM (Cocktail Hour); Family & Bridal Party guests
 * automatically see their earlier 3:30 PM Chapel arrival once they look up their invite or sign in.
 */
export function BasicPlanningInfo({ wedding, events }) {
  const publicEvents = events.filter((ev) => ev.defaultInvited !== false);

  return (
    <section id="planning-basics" className="weekend-section" style={{ paddingTop: 10 }}>
      <div className="container">
        <div className="divider-wrap" style={{ marginBottom: 30 }}>
          <LotusPlumDivider />
        </div>

        <div className="section-header" style={{ marginBottom: 26 }}>
          <p className="kicker">Quick Planning Snapshot</p>
          <h2>The Essentials Before You RSVP</h2>
          <p>
            A quick overview to help you check your calendar and travel plans. Once you RSVP above,
            your personal hub unlocks your exact arrival schedule, food &amp; liquor surveys, and
            one-click hotel, flight, and car booking links.
          </p>
        </div>

        <div className="basics-grid">
          <article className="basic-info-card">
            <p className="kicker">When</p>
            <h3>{wedding.weddingDateLabel}</h3>
            <p>
              Doors open at <strong>4:15 PM</strong> for Cocktail Hour, followed by Courtyard
              Ceremony, Dinner &amp; Speeches, Dancing, and a Sparkler Farewell. Kindly RSVP by{' '}
              <strong>{wedding.rsvpDeadline}</strong>.
            </p>
          </article>

          <article className="basic-info-card">
            <p className="kicker">Venue</p>
            <h3>{wedding.venueName}</h3>
            <p>
              {wedding.venueAddress}. Historic cobblestone courtyards, sycamore trees, and red-rock
              views right along Oak Creek in the heart of Sedona.
            </p>
          </article>

          <article className="basic-info-card">
            <p className="kicker">Getting There</p>
            <h3>Phoenix (PHX) or Flagstaff (FLG)</h3>
            <p>
              <strong>~2 hr scenic drive</strong> north from Phoenix Sky Harbor (most nonstop
              flights &amp; rental cars) or <strong>~45 min</strong> south from Flagstaff Airport.
              Already in AZ? Easy highway drive right up I-17 &amp; SR-179.
            </p>
          </article>

          <article className="basic-info-card">
            <p className="kicker">Hotels &amp; Weather</p>
            <h3>Walking Distance · 74°F / 48°F</h3>
            <p>
              Several hotels sit a <strong>2–8 min walk</strong> from Tlaquepaque (ranging from
              $$–$$$$). Expect warm sunny October afternoons and crisp starlight evenings.
            </p>
          </article>
        </div>

        {/* Public Wedding Day Schedule (4:15 PM start; Chapel auto-unlocks for Family & Bridal Party) */}
        <div className="concierge-card" style={{ marginTop: 20 }}>
          <p className="kicker">Wedding Day Schedule (General Guest Arrival · 4:15 PM)</p>
          <div className="glance-list">
            {publicEvents.map((ev, idx) => (
              <div key={ev.id} className="glance-row">
                <div>
                  <span className="glance-day">
                    {idx + 1}. {ev.timeLabel}
                  </span>
                  <strong>{ev.titleEn}</strong>
                  <span className="glance-sub"> · {ev.titleVi} · {ev.titleZh}</span>
                </div>
                <span className="glance-time">{ev.venue.replace(', Tlaquepaque', '')}</span>
              </div>
            ))}
          </div>
          <p className="field-hint" style={{ marginTop: 14 }}>
            <strong>Family, Bridesmaids &amp; Groomsmen:</strong> Enter your invite code above (or
            sign in) to see your personalized earlier <strong>3:30 PM Chapel Gathering</strong>{' '}
            schedule and calendar invite!
          </p>
        </div>
      </div>
    </section>
  );
}
