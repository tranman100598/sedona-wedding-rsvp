import React from 'react';
import { DoubleHappinessSeal } from './Illustrations.jsx';

export function Header({
  wedding,
  lang,
  setLang,
  copy,
  view,
  setView,
  onJumpTo,
  session,
  onOpenAuth,
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          id="brand-home-btn"
          type="button"
          className="brand-mark"
          onClick={() => {
            setView(session ? 'hub' : 'guest');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <DoubleHappinessSeal size={28} />
          <span className="brand-monogram">{wedding.monogram}</span>
          <span className="brand-location">{wedding.locationLabel}</span>
        </button>

        <nav className="header-nav" aria-label="Primary navigation">
          {session ? (
            <button
              id="nav-my-hub"
              type="button"
              className={`nav-link ${view === 'hub' ? 'active' : ''}`}
              onClick={() => setView('hub')}
            >
              My Hub
            </button>
          ) : null}
          <button
            id="nav-invitation"
            type="button"
            className={`nav-link ${view === 'guest' ? 'active' : ''}`}
            onClick={() => onJumpTo('invitation')}
          >
            {copy.navInvitation}
          </button>
          <button
            id="nav-weekend"
            type="button"
            className="nav-link"
            onClick={() => onJumpTo('weekend')}
          >
            {copy.navWeekend}
          </button>
          {!session && (
            <button
              id="nav-rsvp"
              type="button"
              className="nav-link"
              onClick={() => onJumpTo('rsvp')}
            >
              {copy.navRsvp}
            </button>
          )}
          <button
            id="nav-host-studio"
            type="button"
            className={`nav-link ${view === 'admin' ? 'active' : ''}`}
            onClick={() => setView('admin')}
          >
            {copy.navHost}
          </button>
        </nav>

        <div className="header-actions">
          {!session ? (
            <button
              id="header-signin-btn"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenAuth('signin')}
            >
              Sign In
            </button>
          ) : (
            <button
              id="header-hub-btn"
              type="button"
              className="btn btn-sage btn-sm"
              onClick={() => setView('hub')}
            >
              {session.fullName.split(' ')[0]}’s Hub
            </button>
          )}

          <div className="lang-switch" role="group" aria-label="Language switcher">
            {['en', 'vi', 'zh'].map((code) => (
              <button
                key={code}
                id={`lang-${code}`}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code === 'en' ? 'EN' : code === 'vi' ? 'VI' : '繁中'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
