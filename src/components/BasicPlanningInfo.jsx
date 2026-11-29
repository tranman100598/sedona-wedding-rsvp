import React from 'react';
import { LotusPlumDivider } from './Illustrations.jsx';

/**
 * Compact, scannable pre-RSVP planning essentials so guests have just enough info
 * (dates, venue, airports, hotel range, wedding day schedule) to decide if they can make it.
 */
export function BasicPlanningInfo({ wedding, events }) {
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
            your personal hub unlocks full details, food &amp; liquor surveys, and one-click hotel,
            flight, and car booking links.
          </p>
        </div>

        <div className="basics-grid">
          <article className="basic-info-card">
            <p className="kicker">When</p>
            <h3>{wedding.weddingDateLabel}</h3>
            <p>
              Afternoon through late evening at Tlaquepaque — Chapel, Cocktail Hour, Ceremony,
              Dinner &amp; Speeches, Dancing, and a Sparkler Farewell. Kindly RSVP by{' '}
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

        {/* Wedding Day Schedule At a Glance */}
        <div className="concierge-card" style={{ marginTop: 20 }}>
          <p className="kicker">Wedding Day Schedule (Tentative Times)</p>
          <div className="glance-list">
            {events.map((ev, idx) => (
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
            <strong>What unlocks after you RSVP:</strong> Dinner entrée &amp; allergy survey, open
            bar &amp; liquor preference survey, one-click prefilled flight/car/hotel bookings near
            Tlaquepaque, Sedona local guide, and cocktail-hour Trivia &amp; Bingo!
          </p>
        </div>
      </div>
    </section>
  );
}
