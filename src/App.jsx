import React, { useState, useEffect, useCallback, useRef } from 'react';
import { COPY } from './i18n/copy.js';
import { getWeddingConfig, getHouseholdByCode } from './lib/api.js';
import { getSavedSession, clearSession } from './lib/companionStore.js';
import { Header } from './components/Header.jsx';
import { HeroInvitation } from './components/HeroInvitation.jsx';
import { QuickRsvp } from './components/QuickRsvp.jsx';
import { BasicPlanningInfo } from './components/BasicPlanningInfo.jsx';
import { AdminStudio } from './components/AdminStudio.jsx';
import { CompanionHub } from './components/CompanionHub.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { Toast } from './components/Toast.jsx';
import { EnvelopeEntrance } from './components/EnvelopeEntrance.jsx';
import { DoubleHappinessSeal } from './components/Illustrations.jsx';
import { startAmbientMelody, stopAmbientMelody } from './lib/ambientAudio.js';

const ENTRANCE_SEEN_KEY = 'sedona_entrance_seen_v1';

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('guest'); // guest | hub | admin
  const [config, setConfig] = useState(null);
  const [error, setError] = useState('');
  const [initialCode, setInitialCode] = useState('');

  // The Digital Yes–inspired 2-Act Sedona × Tlaquepaque Envelope Entrance & Ambient Sound
  const [showEntrance, setShowEntrance] = useState(false);
  const [entranceIsReplay, setEntranceIsReplay] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  // Unified guest account session + household
  const [session, setSession] = useState(null);
  const [activeHousehold, setActiveHousehold] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');
  const [initialClaimCode, setInitialClaimCode] = useState('');

  // Global sleek toast feedback
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2800);
  }, []);

  const loadWedding = useCallback(async () => {
    try {
      const data = await getWeddingConfig();
      setConfig(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const hydrateSessionHousehold = useCallback(async (acct) => {
    if (!acct?.inviteCode) return;
    try {
      const res = await getHouseholdByCode(acct.inviteCode);
      setSession(acct);
      setActiveHousehold(res.household);
      return res.household;
    } catch {
      clearSession();
      setSession(null);
      setActiveHousehold(null);
      return null;
    }
  }, []);

  useEffect(() => {
    loadWedding();
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const claim = params.get('claim');
    const forceEntrance = params.get('entrance') === '1';

    if (claim) {
      setInitialClaimCode(claim);
      setAuthModalMode('claim');
      setAuthModalOpen(true);
      return;
    }

    if (code) {
      setInitialCode(code);
      setView('guest');
      setTimeout(() => {
        document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
      return;
    }

    const saved = getSavedSession();
    if (saved) {
      hydrateSessionHousehold(saved).then((hh) => {
        if (hh) setView('hub');
      });
      if (forceEntrance) {
        setEntranceIsReplay(true);
        setShowEntrance(true);
      }
      return;
    }

    const alreadySeen =
      typeof sessionStorage !== 'undefined' && sessionStorage.getItem(ENTRANCE_SEEN_KEY) === '1';
    if (forceEntrance || !alreadySeen) {
      setEntranceIsReplay(forceEntrance);
      setShowEntrance(true);
    }
  }, [loadWedding, hydrateSessionHousehold]);

  const handleEntranceComplete = useCallback(() => {
    try {
      sessionStorage.setItem(ENTRANCE_SEEN_KEY, '1');
    } catch {
      // ignore private-mode storage errors
    }
    setShowEntrance(false);
    setEntranceIsReplay(false);
  }, []);

  function handleReplayEntrance() {
    setEntranceIsReplay(true);
    setShowEntrance(true);
  }

  function handleToggleMusic() {
    if (musicOn) {
      stopAmbientMelody();
      setMusicOn(false);
      showToast('Ambient melody muted');
    } else if (startAmbientMelody()) {
      setMusicOn(true);
      showToast('Playing gentle Sedona harp melody');
    }
  }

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

  async function handleAuthenticated(acct) {
    setAuthModalOpen(false);
    const hh = await hydrateSessionHousehold(acct);
    if (hh) {
      setView('hub');
      showToast(`Welcome back, ${acct.fullName.split(' ')[0]}!`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSignOut() {
    clearSession();
    setSession(null);
    setActiveHousehold(null);
    setView('guest');
    showToast('Signed out cleanly');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      {showEntrance && (
        <EnvelopeEntrance
          wedding={config.wedding}
          isReplay={entranceIsReplay}
          onComplete={handleEntranceComplete}
          onMusicStarted={() => setMusicOn(true)}
        />
      )}

      <Header
        wedding={config.wedding}
        lang={lang}
        setLang={setLang}
        copy={copy}
        view={view}
        setView={setView}
        onJumpTo={handleJumpTo}
        session={session}
        onOpenAuth={(mode) => {
          setAuthModalMode(mode);
          setAuthModalOpen(true);
        }}
      />

      <main>
        {view === 'hub' && session && activeHousehold ? (
          <CompanionHub
            session={session}
            household={activeHousehold}
            onHouseholdUpdated={(updated) => setActiveHousehold(updated)}
            wedding={config.wedding}
            events={config.events}
            entrees={config.entrees}
            lang={lang}
            onSignOut={handleSignOut}
            onNotify={showToast}
          />
        ) : view === 'admin' ? (
          <AdminStudio
            wedding={config.wedding}
            events={config.events}
            onWeddingUpdated={() => {
              loadWedding();
              showToast('Invitation settings updated live!');
            }}
          />
        ) : (
          <>
            <HeroInvitation
              wedding={config.wedding}
              events={config.events}
              copy={copy}
              onJumpTo={handleJumpTo}
              onNotify={showToast}
              onReplayEntrance={handleReplayEntrance}
            />
            <QuickRsvp
              wedding={config.wedding}
              events={config.events}
              copy={copy}
              initialCode={initialCode}
              onNotify={showToast}
              onOpenSignIn={() => {
                setAuthModalMode('signin');
                setAuthModalOpen(true);
              }}
              onAccountCreated={(acct, updatedHousehold) => {
                setSession(acct);
                setActiveHousehold(updatedHousehold);
                setView('hub');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <BasicPlanningInfo wedding={config.wedding} events={config.events} />
          </>
        )}
      </main>

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        initialClaimCode={initialClaimCode}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      {!showEntrance && (
        <button
          id="ambient-music-toggle"
          type="button"
          className={`music-toggle-pill ${musicOn ? 'playing' : ''} ${view === 'hub' ? 'hub-raised' : ''}`}
          onClick={handleToggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Mute ambient wedding melody' : 'Play gentle ambient wedding melody'}
        >
          <span className="music-dot" aria-hidden="true" />
          <span>{musicOn ? 'Music On' : 'Play Music'}</span>
        </button>
      )}

      <Toast message={toastMsg} />

      <footer className={`site-footer ${view === 'hub' ? 'hub-footer-pad' : ''}`}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <DoubleHappinessSeal size={30} />
          </div>
          <p>
            {config.wedding.partnerOne} &amp; {config.wedding.partnerTwo} ·{' '}
            {config.wedding.venueName} · {config.wedding.weddingDateLabel}
          </p>
          <p style={{ marginTop: 4, fontSize: '0.78rem' }}>
            Chúc Trăm Năm Hạnh Phúc · 百年好合
          </p>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              id="footer-replay-entrance-btn"
              type="button"
              className="footer-admin-link"
              onClick={handleReplayEntrance}
            >
              ✦ Replay Envelope Entrance
            </button>
            <button
              id="footer-host-studio-btn"
              type="button"
              className="footer-admin-link"
              onClick={() => {
                setView(view === 'admin' ? (session ? 'hub' : 'guest') : 'admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {view === 'admin' ? '← Back to Wedding App' : 'Host Studio (Couple Login)'}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
