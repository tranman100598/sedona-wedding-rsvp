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
import { DoubleHappinessSeal } from './components/Illustrations.jsx';

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('guest'); // guest | hub | admin
  const [config, setConfig] = useState(null);
  const [error, setError] = useState('');
  const [initialCode, setInitialCode] = useState('');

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
    }
  }, [loadWedding, hydrateSessionHousehold]);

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
          <div style={{ marginTop: 14 }}>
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
