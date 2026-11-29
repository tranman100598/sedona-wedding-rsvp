import React from 'react';
import {
  SedonaRedRocksArt,
  DoubleHappinessSeal,
  CornerLattice,
} from './Illustrations.jsx';

export function HeroInvitation({ wedding, copy, onJumpTo }) {
  return (
    <section id="invitation" className="hero-section" style={{ paddingBottom: 22 }}>
      <div className="container">
        <article className="stationery-card hero-compact">
          <div className="stationery-inner-frame">
            <CornerLattice className="corner-ornament corner-tl" />
            <CornerLattice className="corner-ornament corner-tr" />
            <CornerLattice className="corner-ornament corner-bl" />
            <CornerLattice className="corner-ornament corner-br" />

            <div className="hero-seal-row">
              <DoubleHappinessSeal size={48} />
              <p className="kicker">{copy.ceremonialKicker}</p>
            </div>

            <h1 className="hero-couple-names">
              {wedding.partnerOne}
              <span className="hero-ampersand">&amp;</span>
              {wedding.partnerTwo}
            </h1>

            <p className="hero-subtitle">{copy.heroSubtitle}</p>

            <div className="hero-art-wrap" style={{ maxWidth: 560, marginBottom: 20 }}>
              <SedonaRedRocksArt className="hero-art-svg" />
            </div>

            <div className="hero-meta-strip" style={{ marginBottom: 20 }}>
              <div className="meta-item">
                <span className="meta-label">Weekend</span>
                <span className="meta-value">{wedding.weddingDateLabel}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Venue</span>
                <span className="meta-value">{wedding.venueName}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Destination</span>
                <span className="meta-value">{wedding.locationLabel}</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                id="hero-rsvp-btn"
                type="button"
                className="btn btn-primary"
                onClick={() => onJumpTo('rsvp')}
              >
                {copy.ctaRsvp}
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

            <p className="hero-deadline">
              {copy.rsvpBy} <strong>{wedding.rsvpDeadline}</strong>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
