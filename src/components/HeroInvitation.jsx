import React from 'react';
import {
  SedonaRedRocksArt,
  DoubleHappinessSeal,
  LotusPlumDivider,
  CornerLattice,
} from './Illustrations.jsx';

export function HeroInvitation({ wedding, copy, onJumpTo }) {
  return (
    <section id="invitation" className="hero-section">
      <div className="container">
        <article className="stationery-card">
          <div className="stationery-inner-frame">
            <CornerLattice className="corner-ornament corner-tl" />
            <CornerLattice className="corner-ornament corner-tr" />
            <CornerLattice className="corner-ornament corner-bl" />
            <CornerLattice className="corner-ornament corner-br" />

            <div className="hero-seal-row">
              <DoubleHappinessSeal size={52} />
              <p className="kicker">{copy.ceremonialKicker}</p>
            </div>

            <h1 className="hero-couple-names">
              {wedding.partnerOne}
              <span className="hero-ampersand">&amp;</span>
              {wedding.partnerTwo}
            </h1>

            <p className="hero-subtitle">{copy.heroSubtitle}</p>

            <div className="hero-art-wrap">
              <SedonaRedRocksArt className="hero-art-svg" />
            </div>

            <div className="hero-meta-strip">
              <div className="meta-item">
                <span className="meta-label">Weekend</span>
                <span className="meta-value">{wedding.weddingDateLabel}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Destination</span>
                <span className="meta-value">{wedding.locationLabel}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Venue</span>
                <span className="meta-value">{wedding.venueName}</span>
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
                onClick={() => onJumpTo('weekend')}
              >
                {copy.ctaSchedule}
              </button>
            </div>

            <p className="hero-deadline">
              {copy.rsvpBy} <strong>{wedding.rsvpDeadline}</strong>
            </p>
          </div>
        </article>
      </div>

      <div className="divider-wrap">
        <LotusPlumDivider />
      </div>

      <div className="container story-section">
        <div className="story-box">
          <p className="kicker">{copy.storyKicker}</p>
          <h2>{wedding.storyHeading}</h2>
          <p>{wedding.storyBody}</p>
        </div>
      </div>
    </section>
  );
}
