import React from 'react';
import { EventIllustration, LotusPlumDivider } from './Illustrations.jsx';

export function WeekendSchedule({ events, lang, copy }) {
  return (
    <section id="weekend" className="weekend-section">
      <div className="container">
        <div className="section-header">
          <p className="kicker">{copy.weekendKicker}</p>
          <h2>{copy.weekendHeading}</h2>
          <p>{copy.weekendIntro}</p>
        </div>

        <div className="events-grid">
          {events.map((ev) => {
            const primaryTitle =
              lang === 'vi' ? ev.titleVi : lang === 'zh' ? ev.titleZh : ev.titleEn;
            const secondaryLine =
              lang === 'en'
                ? `${ev.titleVi} · ${ev.titleZh}`
                : lang === 'vi'
                  ? `${ev.titleEn} · ${ev.titleZh}`
                  : `${ev.titleEn} · ${ev.titleVi}`;

            return (
              <article key={ev.id} className="event-card">
                <EventIllustration type={ev.illustration} />
                <div>
                  <p className="event-day">
                    {ev.dayLabel} · {ev.timeLabel}
                  </p>
                  <h3>{primaryTitle}</h3>
                  <p className="event-subtitles">{secondaryLine}</p>
                  <p className="event-desc">{ev.description}</p>
                  <div className="event-meta-list">
                    <span>
                      <strong>Where:</strong> {ev.venue}
                    </span>
                    <span>
                      <strong>Attire:</strong> {ev.attire}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="divider-wrap" style={{ marginTop: 42 }}>
          <LotusPlumDivider />
        </div>
      </div>
    </section>
  );
}
