import React, { useState, useEffect, useCallback } from 'react';
import { COPY } from './i18n/copy.js';
import { getWeddingConfig } from './lib/api.js';
import { Header } from './components/Header.jsx';
import { HeroInvitation } from './components/HeroInvitation.jsx';
import { WeekendSchedule } from './components/WeekendSchedule.jsx';
import { RsvpFlow } from './components/RsvpFlow.jsx';
import { AdminStudio } from './components/AdminStudio.jsx';
import { DoubleHappinessSeal } from './components/Illustrations.jsx';

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('guest'); // guest | admin
  const [config, setConfig] = useState(null);
  const [error, setError] = useState('');
  const [initialCode, setInitialCode] = useState('');

  const loadWedding = useCallback(async () => {
    try {
      const data = await getWeddingConfig();
      setConfig(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadWedding();
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (code) {
      setInitialCode(code);
      setTimeout(() => {
        document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }
  }, [loadWedding]);

  function handleJumpTo(sectionId) {
    if (view !== 'guest') {
      setView('guest');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const copy = COPY[lang] || COPY.en;

  if (error) {
    return (
      <div className="container" style={{ padding: '64px 0', textAlign: 'center' }}>
        <h2>Something went wrong</h2>
        <p style={{ color: 'var(--ink-soft)', marginTop: 8 }}>{error}</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="container" style={{ padding: '96px 0', textAlign: 'center' }}>
        <DoubleHappinessSeal size={44} />
        <p style={{ marginTop: 14, color: 'var(--ink-muted)' }}>Preparing your Sedona invitation…</p>
      </div>
    );
  }

  return (
    <>
      <Header
        wedding={config.wedding}
        lang={lang}
        setLang={setLang}
        copy={copy}
        view={view}
        setView={setView}
        onJumpTo={handleJumpTo}
      />

      <main>
        {view === 'guest' ? (
          <>
            <HeroInvitation wedding={config.wedding} copy={copy} onJumpTo={handleJumpTo} />
            <WeekendSchedule events={config.events} lang={lang} copy={copy} />
            <RsvpFlow
              wedding={config.wedding}
              events={config.events}
              entrees={config.entrees}
              copy={copy}
              initialCode={initialCode}
            />
          </>
        ) : (
          <AdminStudio
            wedding={config.wedding}
            events={config.events}
            onWeddingUpdated={loadWedding}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <DoubleHappinessSeal size={30} />
          </div>
          <p>
            {config.wedding.partnerOne} &amp; {config.wedding.partnerTwo} ·{' '}
            {config.wedding.locationLabel} · {config.wedding.weddingDateLabel}
          </p>
          <p style={{ marginTop: 4, fontSize: '0.78rem' }}>
            Chúc Trăm Năm Hạnh Phúc · 百年好合 · Sedona Companion App Coming Next
          </p>
        </div>
      </footer>
    </>
  );
}
