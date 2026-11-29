import React, { useState, useEffect } from 'react';
import {
  signInWithIdentifier,
  findAccountByClaimCode,
  claimLinkedAccount,
} from '../lib/companionStore.js';
import { DoubleHappinessSeal } from './Illustrations.jsx';

export function AuthModal({ isOpen, initialMode = 'signin', initialClaimCode = '', onClose, onAuthenticated }) {
  const [mode, setMode] = useState(initialMode); // signin | claim
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [claimCode, setClaimCode] = useState(initialClaimCode);
  const [claimProfile, setClaimProfile] = useState(null);
  const [claimName, setClaimName] = useState('');
  const [claimEmail, setClaimEmail] = useState('');
  const [claimPassword, setClaimPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setError('');
    if (initialClaimCode) {
      setClaimCode(initialClaimCode);
      const found = findAccountByClaimCode(initialClaimCode);
      setClaimProfile(found);
      if (found) {
        setClaimName(found.fullName);
        setClaimEmail(found.email || '');
      }
    }
  }, [initialMode, initialClaimCode, isOpen]);

  if (!isOpen) return null;

  function handleSignIn(e) {
    e.preventDefault();
    setError('');
    try {
      const acct = signInWithIdentifier({ identifier, password });
      onAuthenticated(acct);
    } catch (err) {
      setError(err.message);
    }
  }

  function quickDemoLogin(email) {
    setError('');
    try {
      const acct = signInWithIdentifier({ identifier: email, password: 'sedona' });
      onAuthenticated(acct);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLookupClaim(e) {
    e.preventDefault();
    setError('');
    const found = findAccountByClaimCode(claimCode);
    if (!found) {
      setClaimProfile(null);
      setError('Claim code not found. Try CLAIM-JORDAN or CLAIM-CHLOE, or ask your household host.');
      return;
    }
    setClaimProfile(found);
    setClaimName(found.fullName);
    setClaimEmail(found.email || '');
  }

  function handleCompleteClaim(e) {
    e.preventDefault();
    setError('');
    if (!claimEmail.trim()) {
      setError('Please enter your email address to activate your guest account.');
      return;
    }
    try {
      const acct = claimLinkedAccount({
        claimCode,
        fullName: claimName,
        email: claimEmail,
        password: claimPassword || 'sedona',
      });
      onAuthenticated(acct);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Guest Account Access">
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <DoubleHappinessSeal size={42} />
          <h2 style={{ fontSize: '1.9rem', marginTop: 10 }}>
            {mode === 'signin' ? 'Sign In to Wedding Hub' : 'Claim Your Guest / +1 Account'}
          </h2>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem', marginTop: 4 }}>
            {mode === 'signin'
              ? 'Access your Tlaquepaque schedule, prefilled travel bookings, Sedona guide & games.'
              : 'Your household already RSVP’d for you — activate your personal login in 10 seconds.'}
          </p>
        </div>

        <div className="admin-tabs" style={{ justifyContent: 'center', marginBottom: 18 }}>
          <button
            type="button"
            className={`tab-btn ${mode === 'signin' ? 'active' : ''}`}
            onClick={() => {
              setMode('signin');
              setError('');
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`tab-btn ${mode === 'claim' ? 'active' : ''}`}
            onClick={() => {
              setMode('claim');
              setError('');
            }}
          >
            Claim +1 / Family Account
          </button>
        </div>

        {error && <div className="alert-banner alert-error">{error}</div>}

        {mode === 'signin' ? (
          <div>
            <form onSubmit={handleSignIn}>
              <div className="field-group">
                <label className="field-label" htmlFor="auth-identifier">
                  Email or Invite Code
                </label>
                <input
                  id="auth-identifier"
                  className="input"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="hannah.wu@example.com or SUNSET26"
                />
              </div>
              <div className="field-group" style={{ marginTop: 12 }}>
                <label className="field-label" htmlFor="auth-password">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  className="input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your RSVP account password"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>
                Enter Sedona Wedding Hub
              </button>
            </form>

            <div className="demo-codes" style={{ marginTop: 18 }}>
              <span style={{ width: '100%', fontWeight: 600 }}>Compare both schedules (1-tap login):</span>
              <button
                type="button"
                className="code-chip"
                onClick={() => quickDemoLogin('kevin.pham@example.com')}
              >
                Kevin Pham · Bridal Party (3:30 PM Chapel)
              </button>
              <button
                type="button"
                className="code-chip"
                onClick={() => quickDemoLogin('hannah.wu@example.com')}
              >
                Hannah Wu · Guest (4:15 PM Cocktail)
              </button>
            </div>
          </div>
        ) : (
          <div>
            {!claimProfile ? (
              <form onSubmit={handleLookupClaim}>
                <div className="field-group">
                  <label className="field-label" htmlFor="claim-code-input">
                    Personal Claim Code
                  </label>
                  <input
                    id="claim-code-input"
                    className="input"
                    value={claimCode}
                    onChange={(e) => setClaimCode(e.target.value.toUpperCase())}
                    placeholder="e.g. CLAIM-JORDAN"
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 14 }}>
                  Find My Guest Profile
                </button>
                <div className="demo-codes" style={{ marginTop: 14 }}>
                  <span>Try a sample +1 / family claim code:</span>
                  {['CLAIM-JORDAN', 'CLAIM-CHLOE'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="code-chip"
                      onClick={() => {
                        setClaimCode(c);
                        const f = findAccountByClaimCode(c);
                        setClaimProfile(f);
                        if (f) {
                          setClaimName(f.fullName);
                          setClaimEmail(f.email || '');
                        }
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </form>
            ) : (
              <form onSubmit={handleCompleteClaim}>
                <div className="alert-banner alert-success">
                  Linked to household <strong>{claimProfile.inviteCode}</strong> — your hotel,
                  dates, and events are already synced!
                </div>
                <div className="field-group" style={{ marginTop: 10 }}>
                  <label className="field-label">Your Name</label>
                  <input
                    className="input"
                    value={claimName}
                    onChange={(e) => setClaimName(e.target.value)}
                    required
                  />
                </div>
                <div className="field-group" style={{ marginTop: 10 }}>
                  <label className="field-label">Your Email *</label>
                  <input
                    type="email"
                    className="input"
                    value={claimEmail}
                    onChange={(e) => setClaimEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="field-group" style={{ marginTop: 10 }}>
                  <label className="field-label">Choose a Password</label>
                  <input
                    type="password"
                    className="input"
                    value={claimPassword}
                    onChange={(e) => setClaimPassword(e.target.value)}
                    placeholder="Create your login password"
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>
                  Activate My Account &amp; Enter Hub
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
