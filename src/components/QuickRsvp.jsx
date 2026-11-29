import React, { useState, useEffect } from 'react';
import { DoubleHappinessSeal, CelebrationBurst } from './Illustrations.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';
import {
  getHouseholdByCode,
  lookupHousehold,
  openRegisterHousehold,
  submitHouseholdRsvp,
} from '../lib/api.js';
import { provisionHouseholdAccounts } from '../lib/companionStore.js';

export function QuickRsvp({
  wedding,
  events,
  copy,
  initialCode = '',
  preloadedHousehold = null,
  onAccountCreated,
  onOpenSignIn,
  onNotify,
}) {
  const [step, setStep] = useState(1); // 1: lookup, 2: attend + account, 3: confirmed
  const [query, setQuery] = useState(initialCode);
  const [matches, setMatches] = useState([]);
  const [searching, setSearching] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Open registration
  const [showOpenForm, setShowOpenForm] = useState(false);
  const [openName, setOpenName] = useState('');
  const [openEmail, setOpenEmail] = useState('');
  const [openExtraGuest, setOpenExtraGuest] = useState('');

  // Active household + account creation
  const [household, setHousehold] = useState(null);
  const [accountPassword, setAccountPassword] = useState('');
  const [provisioned, setProvisioned] = useState(null);
  const [copiedClaim, setCopiedClaim] = useState('');
  const [expandedGuests, setExpandedGuests] = useState({});

  useEffect(() => {
    if (preloadedHousehold) {
      selectHousehold(preloadedHousehold);
    } else if (initialCode) {
      loadByCode(initialCode);
    }
  }, [preloadedHousehold, initialCode]);

  async function loadByCode(code) {
    setError('');
    setSearching(true);
    try {
      const data = await getHouseholdByCode(code);
      selectHousehold(data.household);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  function selectHousehold(h) {
    const hydrated = {
      ...h,
      guests: h.guests.map((g) => {
        const nextResp = { ...g.eventResponses };
        for (const evId of h.invitedEvents) {
          if (!nextResp[evId] || nextResp[evId] === 'pending') {
            nextResp[evId] = 'attending';
          }
        }
        return { ...g, eventResponses: nextResp };
      }),
    };
    setHousehold(hydrated);
    setMatches([]);
    setError('');
    setStep(2);
  }

  async function handleLookup(e, overrideQuery) {
    if (e) e.preventDefault();
    const q = (overrideQuery ?? query).trim();
    if (!q) {
      setError('Please enter your name or invite code.');
      return;
    }
    setError('');
    setSearching(true);
    try {
      const data = await lookupHousehold(q);
      if (data.matches.length === 0) {
        setMatches([]);
        setError('No matching invitation found. Try your invite code or start an open RSVP below.');
      } else if (data.matches.length === 1) {
        selectHousehold(data.matches[0]);
      } else {
        setMatches(data.matches);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  async function handleOpenRegister(e) {
    e.preventDefault();
    if (!openName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    setError('');
    setSearching(true);
    try {
      const data = await openRegisterHousehold({
        fullName: openName,
        email: openEmail,
        extraGuestName: openExtraGuest,
      });
      setShowOpenForm(false);
      selectHousehold(data.household);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  function updateGuest(guestId, updater) {
    setHousehold((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => (g.id === guestId ? updater(g) : g)),
    }));
  }

  function setAllStatus(status) {
    setHousehold((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => {
        const nextResp = { ...g.eventResponses };
        for (const evId of prev.invitedEvents) nextResp[evId] = status;
        return { ...g, eventResponses: nextResp };
      }),
    }));
  }

  const anyAttending = household
    ? household.guests.some((g) => Object.values(g.eventResponses || {}).includes('attending'))
    : false;

  async function handleSubmitQuickRsvp(e) {
    e.preventDefault();
    setError('');
    if (anyAttending && !household.email?.trim()) {
      setError('Please enter your email so we can create your Wedding Hub account.');
      return;
    }
    setSubmitting(true);
    try {
      const data = await submitHouseholdRsvp(household);
      setHousehold(data.household);
      const acctResult = provisionHouseholdAccounts({
        household: data.household,
        primaryGuestId: data.household.guests[0]?.id,
        email: data.household.email,
        password: accountPassword,
      });
      setProvisioned(acctResult);
      setStep(3);
      onNotify?.('RSVP confirmed & Wedding Hub unlocked!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function shareOrCopyClaimUrl(claimCode, guestName) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?claim=${encodeURIComponent(claimCode)}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Tommy & Maxine — Sedona Wedding App',
          text: `Hey ${guestName}! Tap to activate your linked guest account for Tommy & Maxine's wedding at Tlaquepaque:`,
          url,
        });
        onNotify?.(`Shared invite link with ${guestName}!`);
        return;
      } catch {
        // user canceled share sheet — fall back to clipboard
      }
    }
    navigator.clipboard?.writeText(url);
    setCopiedClaim(claimCode);
    onNotify?.(`Copied claim link for ${guestName}`);
    setTimeout(() => setCopiedClaim(''), 2500);
  }

  const invitedEventObjects = household
    ? events.filter((ev) => household.invitedEvents.includes(ev.id))
    : [];

  return (
    <section id="rsvp" className="quick-rsvp-wrap">
      <div className="container">
        <div className="rsvp-shell">
          {/* Simple 2-step progress */}
          <div className="step-bar" aria-label="Quick RSVP steps">
            {[
              { num: 1, label: 'Find Invite' },
              { num: 2, label: 'RSVP & Account' },
              { num: 3, label: 'Unlock Hub' },
            ].map((s) => (
              <div
                key={s.num}
                className={`step-pill ${step === s.num ? 'active' : step > s.num ? 'done' : ''}`}
              >
                <span className="step-num">{step > s.num ? '✓' : s.num}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          {error && <div className="alert-banner alert-error">{error}</div>}

          {/* STEP 1: FIND INVITATION */}
          {step === 1 && (
            <div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <div>
                  <p className="kicker">{copy.rsvpKicker}</p>
                  <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.35rem)', marginTop: 4 }}>
                    {copy.rsvpHeading}
                  </h2>
                </div>
                {onOpenSignIn && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={onOpenSignIn}
                  >
                    Already RSVP’d? Sign In
                  </button>
                )}
              </div>

              <p style={{ color: 'var(--ink-soft)', marginTop: 8, fontSize: '0.93rem' }}>
                Let us know if you can celebrate with us in Sedona. Once you RSVP, you’ll unlock
                your personal hub for **food &amp; bar preferences**, **prefilled hotel/flight/car
                links**, **full schedule**, and **wedding games**.
              </p>

              <form className="lookup-form" onSubmit={handleLookup}>
                <input
                  id="rsvp-lookup-input"
                  className="input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  aria-label="Guest name or invite code"
                />
                <button
                  id="rsvp-lookup-submit"
                  type="submit"
                  className="btn btn-primary"
                  disabled={searching}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {searching ? 'Searching…' : copy.searchButton}
                </button>
              </form>

              <div className="demo-codes">
                <span style={{ width: '100%', fontWeight: 600 }}>Test different schedules:</span>
                {[
                  { code: 'LOTUS26', label: 'LOTUS26 · Family (3:30 PM Chapel)' },
                  { code: 'OOLONG26', label: 'OOLONG26 · Family (3:30 PM Chapel)' },
                  { code: 'MESA26', label: 'MESA26 · Guest +1 (4:15 PM Cocktail)' },
                  { code: 'SUNSET26', label: 'SUNSET26 · Guest (4:15 PM Cocktail)' },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className="code-chip"
                    onClick={() => {
                      setQuery(item.code);
                      handleLookup(null, item.code);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {matches.length > 0 && (
                <div className="match-list">
                  <p className="field-label" style={{ marginTop: 6 }}>
                    Select your household
                  </p>
                  {matches.map((m) => (
                    <div key={m.id} className="match-row">
                      <div>
                        <div className="match-title">{m.householdName}</div>
                        <div className="match-sub">
                          {m.guests.map((g) => g.fullName).join(', ')} · Code {m.inviteCode}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => selectHousehold(m)}
                      >
                        Select
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {wedding.allowOpenRsvp && (
                <div style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
                  {!showOpenForm ? (
                    <button
                      id="toggle-open-rsvp-btn"
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setShowOpenForm(true)}
                    >
                      Not seeing your name? Start a quick RSVP →
                    </button>
                  ) : (
                    <form onSubmit={handleOpenRegister}>
                      <p className="field-label" style={{ marginBottom: 10 }}>
                        Quick Guest Registration
                      </p>
                      <div className="form-grid-2">
                        <div className="field-group">
                          <label className="field-label" htmlFor="open-name">
                            Your Full Name *
                          </label>
                          <input
                            id="open-name"
                            className="input"
                            value={openName}
                            onChange={(e) => setOpenName(e.target.value)}
                            placeholder="e.g. David Lin"
                            required
                          />
                        </div>
                        <div className="field-group">
                          <label className="field-label" htmlFor="open-email">
                            Email Address
                          </label>
                          <input
                            id="open-email"
                            type="email"
                            className="input"
                            value={openEmail}
                            onChange={(e) => setOpenEmail(e.target.value)}
                            placeholder="you@example.com"
                          />
                        </div>
                      </div>
                      <div className="field-group" style={{ marginTop: 10 }}>
                        <label className="field-label" htmlFor="open-plus-one">
                          Partner / +1 Name (optional)
                        </label>
                        <input
                          id="open-plus-one"
                          className="input"
                          value={openExtraGuest}
                          onChange={(e) => setOpenExtraGuest(e.target.value)}
                          placeholder="Leave blank if attending solo"
                        />
                      </div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                        <button type="submit" className="btn btn-primary btn-sm">
                          Continue →
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setShowOpenForm(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 2: CAN YOU MAKE IT? + CREATE ACCOUNT */}
          {step === 2 && household && (
            <form onSubmit={handleSubmitQuickRsvp}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <div>
                  <p className="kicker">Invitation · {household.inviteCode}</p>
                  <h2 style={{ fontSize: '1.9rem', marginTop: 4 }}>{household.householdName}</h2>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setAllStatus('attending')}
                  >
                    Accept All
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setAllStatus('declined')}
                  >
                    Decline All
                  </button>
                </div>
              </div>

              {household.guests.map((guest) => {
                const guestAttendingCount = invitedEventObjects.filter(
                  (ev) => (guest.eventResponses?.[ev.id] || 'attending') === 'attending'
                ).length;
                const guestAttending = guestAttendingCount > 0;
                const isExpanded = Boolean(expandedGuests[guest.id]);

                const setGuestAll = (status) => {
                  updateGuest(guest.id, (g) => {
                    const nextResp = { ...g.eventResponses };
                    for (const ev of invitedEventObjects) nextResp[ev.id] = status;
                    return { ...g, eventResponses: nextResp };
                  });
                };

                return (
                  <div key={guest.id} className="guest-block">
                    <div className="guest-block-header">
                      {guest.isPlusOne ? (
                        <div style={{ flex: 1, minWidth: 220 }}>
                          <label className="field-label" htmlFor={`plus-one-${guest.id}`}>
                            Your +1 Guest’s Name (we’ll create a linked account for them too!)
                          </label>
                          <input
                            id={`plus-one-${guest.id}`}
                            className="input"
                            style={{ marginTop: 6 }}
                            value={guest.fullName}
                            onChange={(e) =>
                              updateGuest(guest.id, (g) => ({ ...g, fullName: e.target.value }))
                            }
                            placeholder="Enter your +1's full name"
                          />
                        </div>
                      ) : (
                        <div className="guest-name-title">
                          {guest.fullName}
                          {guest.isChild && (
                            <span
                              style={{
                                marginLeft: 8,
                                fontSize: '0.78rem',
                                color: 'var(--ink-muted)',
                                fontFamily: 'var(--font-sans)',
                              }}
                            >
                              (Child)
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Clean single Wedding Day toggle */}
                    <div className="event-rsvp-row" style={{ borderBottom: isExpanded ? '1px dashed var(--line)' : 'none' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                          Wedding Celebration · {wedding.weddingDateLabel}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          {invitedEventObjects.some((e) => e.id === 'chapel')
                            ? 'Arrive 3:30 PM (Family & Bridal Party) · Chapel, Cocktail, Ceremony, Dinner, Dance & Sparklers'
                            : 'Arrive 4:15 PM · Cocktail Hour, Ceremony, Dinner & Speeches, Dance & Sparklers'}
                          {guestAttending && guestAttendingCount < invitedEventObjects.length
                            ? ` (${guestAttendingCount} of ${invitedEventObjects.length} parts)`
                            : ''}
                        </div>
                      </div>
                      <div className="toggle-pair">
                        <button
                          type="button"
                          className={`choice-btn accept ${guestAttending ? 'selected' : ''}`}
                          onClick={() => setGuestAll('attending')}
                        >
                          {copy.attending}
                        </button>
                        <button
                          type="button"
                          className={`choice-btn decline ${!guestAttending ? 'selected' : ''}`}
                          onClick={() => setGuestAll('declined')}
                        >
                          {copy.declining}
                        </button>
                      </div>
                    </div>

                    <div style={{ marginTop: 6 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 8px', fontSize: '0.78rem' }}
                        onClick={() =>
                          setExpandedGuests((prev) => ({
                            ...prev,
                            [guest.id]: !prev[guest.id],
                          }))
                        }
                      >
                        {isExpanded
                          ? 'Hide individual schedule segments ▲'
                          : 'Only attending part of the day? Customize segments ▾'}
                      </button>
                    </div>

                    {isExpanded &&
                      invitedEventObjects.map((ev) => {
                        const st = guest.eventResponses?.[ev.id] || 'attending';
                        return (
                          <div key={ev.id} className="event-rsvp-row">
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{ev.titleEn}</div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                                {ev.timeLabel} · {ev.venue.replace(', Tlaquepaque', '')}
                              </div>
                            </div>
                            <div className="toggle-pair">
                              <button
                                type="button"
                                className={`choice-btn accept ${st === 'attending' ? 'selected' : ''}`}
                                onClick={() =>
                                  updateGuest(guest.id, (g) => ({
                                    ...g,
                                    eventResponses: { ...g.eventResponses, [ev.id]: 'attending' },
                                  }))
                                }
                              >
                                Going
                              </button>
                              <button
                                type="button"
                                className={`choice-btn decline ${st === 'declined' ? 'selected' : ''}`}
                                onClick={() =>
                                  updateGuest(guest.id, (g) => ({
                                    ...g,
                                    eventResponses: { ...g.eventResponses, [ev.id]: 'declined' },
                                  }))
                                }
                              >
                                Can’t Make It
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                );
              })}

              {/* Create Guest Account Box */}
              <div className="concierge-card" style={{ marginTop: 18 }}>
                <p className="kicker">
                  {anyAttending ? 'Create Your Wedding App Account' : 'Optional Note'}
                </p>
                <h3 style={{ fontSize: '1.35rem', marginTop: 4, marginBottom: 6 }}>
                  {anyAttending
                    ? 'Unlock Food, Liquor & Travel Surveys Next'
                    : 'Let Us Know How to Stay in Touch'}
                </h3>
                <p className="field-hint" style={{ marginBottom: 14 }}>
                  {anyAttending
                    ? 'Right after you RSVP, you’ll enter your personal Sedona Hub to pick your dinner entrée, liquor/bar favorites, hotel near Tlaquepaque, and prefilled flights & car rentals.'
                    : 'We’ll miss celebrating with you in Sedona — feel free to leave a note for Tommy & Maxine.'}
                </p>

                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="quick-rsvp-email">
                      Email Address {anyAttending ? '*' : '(optional)'}
                    </label>
                    <input
                      id="quick-rsvp-email"
                      type="email"
                      className="input"
                      required={anyAttending}
                      value={household.email}
                      onChange={(e) => setHousehold({ ...household, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  {anyAttending ? (
                    <div className="field-group">
                      <label className="field-label" htmlFor="quick-rsvp-pass">
                        Choose an App Password
                      </label>
                      <input
                        id="quick-rsvp-pass"
                        type="password"
                        className="input"
                        value={accountPassword}
                        onChange={(e) => setAccountPassword(e.target.value)}
                        placeholder="Create your login password"
                      />
                    </div>
                  ) : (
                    <div className="field-group">
                      <label className="field-label" htmlFor="decline-note">
                        Note for Tommy &amp; Maxine
                      </label>
                      <input
                        id="decline-note"
                        className="input"
                        value={household.blessingNote || ''}
                        onChange={(e) =>
                          setHousehold({ ...household, blessingNote: e.target.value })
                        }
                        placeholder="Sending love from afar…"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="flow-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                  ← Change Household
                </button>
                <button
                  id="rsvp-final-submit"
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Creating Your Hub…'
                    : anyAttending
                      ? 'Confirm RSVP & Unlock Hub →'
                      : 'Send Response'}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: UNLOCKED! */}
          {step === 3 && household && (
            <div key="rsvp-step-3" className="keepsake-card anim-step-enter" style={{ position: 'relative' }}>
              <div style={{ position: 'relative', display: 'inline-flex', justifyContent: 'center', marginBottom: 14 }}>
                <CelebrationBurst active={household.rsvpStatus === 'attending'} />
                <DoubleHappinessSeal size={66} stamped />
              </div>
              <p className="kicker">{copy.confirmedBanner}</p>
              <h2 style={{ fontSize: '2.1rem', marginTop: 8 }}>
                {household.rsvpStatus === 'attending'
                  ? `You’re In! Welcome, ${household.householdName}`
                  : `Thank You, ${household.householdName}`}
              </h2>
              <p style={{ color: 'var(--ink-soft)', maxWidth: 520, margin: '10px auto 0' }}>
                {household.rsvpStatus === 'attending'
                  ? 'Your RSVP is confirmed and your account is ready! Head into your Sedona Hub next to choose your dinner entrée, liquor & bar preferences, and book your Tlaquepaque hotel, flights & rental car.'
                  : 'We received your response and will be thinking of you with love during our celebration.'}
              </p>

              {household.rsvpStatus === 'attending' && onAccountCreated && provisioned?.primaryAccount && (
                <div className="pass-box">
                  <p className="kicker">Next Step · Your Wedding Hub Is Ready</p>
                  <div className="pass-code" style={{ fontSize: '1.85rem' }}>
                    {household.companionPassCode}
                  </div>
                  <button
                    id="enter-wedding-hub-btn"
                    type="button"
                    className="btn btn-primary btn-shimmer"
                    style={{ width: '100%', marginTop: 10 }}
                    onClick={() => onAccountCreated(provisioned.primaryAccount, household)}
                  >
                    Enter Hub: Food, Bar &amp; Travel Surveys →
                  </button>
                  <div style={{ marginTop: 12 }}>
                    <CalendarQuickAdd
                      wedding={wedding}
                      events={invitedEventObjects}
                      household={household}
                      showWeddingDay
                      showRsvpReminder={false}
                      compact
                      onNotify={onNotify}
                    />
                  </div>
                </div>
              )}

              {provisioned?.householdAccounts?.filter((a) => !a.isPrimary).length > 0 && (
                <div className="claim-links-panel">
                  <p className="kicker">Accounts Ready for Your Partner / +1</p>
                  <p className="field-hint" style={{ margin: '6px 0 12px' }}>
                    Send these 1-tap links so everyone in your party gets their own login for the
                    hub, food/liquor surveys, and wedding-day games:
                  </p>
                  <div className="leaderboard-list">
                    {provisioned.householdAccounts
                      .filter((a) => !a.isPrimary)
                      .map((acct) => (
                        <div key={acct.key} className="leaderboard-row">
                          <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                              {acct.fullName}
                              {acct.isPlusOne ? ' (+1)' : ''}
                            </div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              Code: <code>{acct.claimCode}</code>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => shareOrCopyClaimUrl(acct.claimCode, acct.fullName)}
                          >
                            {copiedClaim === acct.claimCode
                              ? 'Copied ✓'
                              : navigator.share
                                ? 'Text Link'
                                : 'Copy Link'}
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
