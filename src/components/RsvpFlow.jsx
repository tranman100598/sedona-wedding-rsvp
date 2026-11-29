import React, { useState, useEffect } from 'react';
import { DoubleHappinessSeal } from './Illustrations.jsx';
import { TravelConcierge } from './TravelConcierge.jsx';
import {
  getHouseholdByCode,
  lookupHousehold,
  openRegisterHousehold,
  submitHouseholdRsvp,
} from '../lib/api.js';
import { provisionHouseholdAccounts } from '../lib/companionStore.js';

const DIETARY_OPTIONS = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Nut Allergy',
  'Shellfish Allergy',
  'Dairy-Free',
];

function downloadCalendarFile(wedding, household, events) {
  const attendingEvents = events.filter((ev) =>
    household.guests.some((g) => g.eventResponses?.[ev.id] === 'attending')
  );
  const startCompact = (wedding.weddingIsoStart || '2026-10-16').replace(/-/g, '');
  const endCompact = (wedding.weddingIsoEnd || '2026-10-19').replace(/-/g, '');
  const eventNames = attendingEvents.map((e) => `${e.dayLabel}: ${e.titleEn}`).join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sedona Wedding RSVP//EN',
    'BEGIN:VEVENT',
    `DTSTART;VALUE=DATE:${startCompact}`,
    `DTEND;VALUE=DATE:${endCompact}`,
    `SUMMARY:${wedding.partnerOne} & ${wedding.partnerTwo} — Sedona Wedding Weekend`,
    `LOCATION:${wedding.venueName}, ${wedding.venueAddress}`,
    `DESCRIPTION:Sedona Companion Pass: ${household.companionPassCode || 'Pending'}\\n${eventNames}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sedona-wedding-weekend.ics';
  a.click();
  URL.revokeObjectURL(url);
}

export function RsvpFlow({
  wedding,
  events,
  entrees,
  copy,
  initialCode = '',
  onAccountCreated,
}) {
  const [step, setStep] = useState(1); // 1: lookup, 2: events, 3: menu, 4: travel/account, 5: confirmed
  const [query, setQuery] = useState(initialCode);
  const [matches, setMatches] = useState([]);
  const [searching, setSearching] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Open self-registration mode
  const [showOpenForm, setShowOpenForm] = useState(false);
  const [openName, setOpenName] = useState('');
  const [openEmail, setOpenEmail] = useState('');
  const [openExtraGuest, setOpenExtraGuest] = useState('');

  // Guest Account created during RSVP
  const [accountPassword, setAccountPassword] = useState('');
  const [provisioned, setProvisioned] = useState(null);
  const [copiedClaim, setCopiedClaim] = useState('');

  // Active household form state
  const [household, setHousehold] = useState(null);

  useEffect(() => {
    if (initialCode) {
      loadByCode(initialCode);
    }
  }, [initialCode]);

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
        setError(
          'No matching invitation found. Double-check the spelling, try your invite code, or register below.'
        );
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

  const banquetGuests = household
    ? household.guests.filter((g) => g.eventResponses?.['ceremony-banquet'] === 'attending')
    : [];

  const anyAttending = household
    ? household.guests.some((g) => Object.values(g.eventResponses || {}).includes('attending'))
    : false;

  async function handleSubmitRsvp() {
    setError('');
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
      setStep(5);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function copyClaimUrl(claimCode) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?claim=${encodeURIComponent(claimCode)}`;
    navigator.clipboard?.writeText(url);
    setCopiedClaim(claimCode);
    setTimeout(() => setCopiedClaim(''), 2500);
  }

  const invitedEventObjects = household
    ? events.filter((ev) => household.invitedEvents.includes(ev.id))
    : [];

  const stepLabels = [
    { num: 1, label: 'Find Invite' },
    { num: 2, label: 'Events' },
    { num: 3, label: 'Menu' },
    { num: 4, label: 'Travel & Wishes' },
    { num: 5, label: 'Pass' },
  ];

  return (
    <section id="rsvp" className="rsvp-section">
      <div className="container">
        <div className="rsvp-shell">
          <div className="step-bar" aria-label="RSVP progress">
            {stepLabels.map((s) => (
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

          {/* STEP 1: INVITATION LOOKUP */}
          {step === 1 && (
            <div>
              <p className="kicker">{copy.rsvpKicker}</p>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)', marginTop: 6 }}>
                {copy.rsvpHeading}
              </h2>
              <p style={{ color: 'var(--ink-soft)', marginTop: 8 }}>{copy.rsvpSubheading}</p>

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
                <span>Try a sample household code:</span>
                {['LOTUS26', 'OOLONG26', 'MESA26', 'SUNSET26'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className="code-chip"
                    onClick={() => {
                      setQuery(code);
                      handleLookup(null, code);
                    }}
                  >
                    {code}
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
                <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                  {!showOpenForm ? (
                    <button
                      id="toggle-open-rsvp-btn"
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setShowOpenForm(true)}
                    >
                      Not seeing your name? Start an open RSVP →
                    </button>
                  ) : (
                    <form onSubmit={handleOpenRegister}>
                      <p className="field-label" style={{ marginBottom: 12 }}>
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
                      <div className="field-group" style={{ marginTop: 12 }}>
                        <label className="field-label" htmlFor="open-plus-one">
                          Partner / Plus-One Name (optional)
                        </label>
                        <input
                          id="open-plus-one"
                          className="input"
                          value={openExtraGuest}
                          onChange={(e) => setOpenExtraGuest(e.target.value)}
                          placeholder="Leave blank if attending solo"
                        />
                      </div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                        <button type="submit" className="btn btn-primary btn-sm">
                          Continue to Events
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

          {/* STEP 2: HOUSEHOLD & EVENTS */}
          {step === 2 && household && (
            <div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div>
                  <p className="kicker">Invitation · {household.inviteCode}</p>
                  <h2 style={{ fontSize: '2rem', marginTop: 4 }}>{household.householdName}</h2>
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

              {household.guests.map((guest) => (
                <div key={guest.id} className="guest-block">
                  <div className="guest-block-header">
                    {guest.isPlusOne ? (
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <label className="field-label" htmlFor={`plus-one-${guest.id}`}>
                          Plus-One Guest Name
                        </label>
                        <input
                          id={`plus-one-${guest.id}`}
                          className="input"
                          style={{ marginTop: 6 }}
                          value={guest.fullName}
                          onChange={(e) =>
                            updateGuest(guest.id, (g) => ({ ...g, fullName: e.target.value }))
                          }
                          placeholder="Enter your guest's full name"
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

                  {invitedEventObjects.map((ev) => {
                    const st = guest.eventResponses?.[ev.id] || 'attending';
                    return (
                      <div key={ev.id} className="event-rsvp-row">
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{ev.titleEn}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                            {ev.dayLabel} · {ev.timeLabel}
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
                            {copy.attending}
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
                            {copy.declining}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}

              <div className="flow-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                  ← Change Household
                </button>
                <button
                  id="rsvp-next-to-menu"
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setStep(banquetGuests.length > 0 ? 3 : 4)}
                >
                  {banquetGuests.length > 0 ? 'Continue to Banquet Menu →' : 'Continue to Notes →'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: BANQUET MENU & DIETARY */}
          {step === 3 && household && (
            <div>
              <p className="kicker">Saturday Evening Banquet</p>
              <h2 style={{ fontSize: '2rem', marginTop: 4 }}>Entrée Selection &amp; Dietary Care</h2>
              <p style={{ color: 'var(--ink-soft)', margin: '6px 0 20px', fontSize: '0.92rem' }}>
                Our Sedona banquet blends Vietnamese herbs, Taiwanese slow-braised flavors, and
                Southwest seasonal ingredients.
              </p>

              {banquetGuests.map((guest) => (
                <div key={guest.id} className="guest-block">
                  <div className="guest-name-title" style={{ marginBottom: 10 }}>
                    {guest.fullName}
                  </div>

                  <p className="field-label">Choose Entrée</p>
                  <div className="entree-grid">
                    {entrees.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`entree-option ${guest.entreeId === m.id ? 'selected' : ''}`}
                        onClick={() =>
                          updateGuest(guest.id, (g) => ({ ...g, entreeId: m.id }))
                        }
                      >
                        <div className="entree-name">{m.name}</div>
                        <div className="entree-sub">{m.subtitle}</div>
                      </button>
                    ))}
                  </div>

                  <p className="field-label" style={{ marginTop: 16 }}>
                    Dietary Needs / Allergies
                  </p>
                  <div className="tag-row">
                    {DIETARY_OPTIONS.map((tag) => {
                      const active = (guest.dietaryTags || []).includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          className={`diet-tag ${active ? 'selected' : ''}`}
                          onClick={() =>
                            updateGuest(guest.id, (g) => {
                              const curr = g.dietaryTags || [];
                              return {
                                ...g,
                                dietaryTags: active
                                  ? curr.filter((t) => t !== tag)
                                  : [...curr, tag],
                              };
                            })
                          }
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>

                  <div className="field-group" style={{ marginTop: 12 }}>
                    <input
                      className="input"
                      value={guest.allergyNotes || ''}
                      onChange={(e) =>
                        updateGuest(guest.id, (g) => ({ ...g, allergyNotes: e.target.value }))
                      }
                      placeholder="Specific allergies or notes for our chef (optional)"
                    />
                  </div>
                </div>
              ))}

              <div className="flow-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
                  ← Back to Events
                </button>
                <button
                  id="rsvp-next-to-travel"
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setStep(4)}
                >
                  Continue to Travel &amp; Wishes →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: TRAVEL CONCIERGE, HOTELS & WISHES */}
          {step === 4 && household && (
            <div>
              <p className="kicker">Tlaquepaque Travel &amp; Booking Assistant</p>
              <h2 style={{ fontSize: '2rem', marginTop: 4 }}>
                {anyAttending
                  ? 'Plan Your Trip to Tlaquepaque, Sedona'
                  : 'Send a Note to Tommy & Maxine'}
              </h2>
              <p style={{ color: 'var(--ink-soft)', margin: '6px 0 20px', fontSize: '0.92rem' }}>
                {anyAttending
                  ? 'Tell us where you’re coming from and your dates — we’ll automatically prefill flights, rental cars, and hotels right near Tlaquepaque for you.'
                  : 'We will miss celebrating with you in Sedona — feel free to leave your email and a warm wish below.'}
              </p>

              {anyAttending && (
                <TravelConcierge
                  household={household}
                  setHousehold={setHousehold}
                  attendingCount={
                    household.guests.filter((g) =>
                      Object.values(g.eventResponses || {}).includes('attending')
                    ).length
                  }
                  wedding={wedding}
                />
              )}

              <div className="concierge-card" style={{ marginTop: 18 }}>
                <p className="kicker">Create Your Guest Account &amp; Send a Blessing</p>
                <h3 style={{ fontSize: '1.4rem', marginTop: 4, marginBottom: 6 }}>
                  Unlock Your Sedona Wedding App
                </h3>
                <p className="field-hint" style={{ marginBottom: 14 }}>
                  Submitting your RSVP creates your personal account (and generates instant claim
                  links for any family members or +1s in your party) to access your schedule,
                  Tlaquepaque directions, Sedona guide &amp; wedding-day games.
                </p>

                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="rsvp-email">
                      Email Address (Your App Login)
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      className="input"
                      value={household.email}
                      onChange={(e) => setHousehold({ ...household, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="rsvp-account-password">
                      Create App Password
                    </label>
                    <input
                      id="rsvp-account-password"
                      type="password"
                      className="input"
                      value={accountPassword}
                      onChange={(e) => setAccountPassword(e.target.value)}
                      placeholder="Set a password for your guest hub"
                    />
                  </div>
                </div>

                <div className="form-grid-2" style={{ marginTop: 14 }}>
                  <div className="field-group">
                    <label className="field-label" htmlFor="rsvp-phone">
                      Mobile Number (optional, for weekend shuttle texts)
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      className="input"
                      value={household.phone}
                      onChange={(e) => setHousehold({ ...household, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {anyAttending && (
                    <div className="field-group">
                      <label className="field-label" htmlFor="rsvp-song">
                        Song That Gets You on the Dance Floor
                      </label>
                      <input
                        id="rsvp-song"
                        className="input"
                        value={household.songRequest}
                        onChange={(e) =>
                          setHousehold({ ...household, songRequest: e.target.value })
                        }
                        placeholder="Artist — Song title"
                      />
                    </div>
                  )}
                </div>

                {anyAttending && (
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginTop: 14,
                      padding: '12px 14px',
                      background: 'var(--bg-sand)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                    }}
                  >
                    <input
                      id="rsvp-shuttle-checkbox"
                      type="checkbox"
                      checked={household.needsShuttle}
                      onChange={(e) =>
                        setHousehold({ ...household, needsShuttle: e.target.checked })
                      }
                    />
                    <span>
                      Reserve spots for our household on the wedding shuttle to Tlaquepaque
                    </span>
                  </label>
                )}

                <div className="field-group" style={{ marginTop: 14 }}>
                  <label className="field-label" htmlFor="rsvp-blessing">
                    Blessing or Note for {wedding.partnerOne} &amp; {wedding.partnerTwo}
                  </label>
                  <textarea
                    id="rsvp-blessing"
                    className="textarea"
                    value={household.blessingNote}
                    onChange={(e) => setHousehold({ ...household, blessingNote: e.target.value })}
                    placeholder="Share a memory, marriage advice, or warm blessing (Chúc trăm năm hạnh phúc · 百年好合)…"
                  />
                </div>
              </div>

              <div className="flow-footer">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setStep(banquetGuests.length > 0 ? 3 : 2)}
                >
                  ← Back
                </button>
                <button
                  id="rsvp-final-submit"
                  type="button"
                  className="btn btn-primary"
                  disabled={submitting}
                  onClick={handleSubmitRsvp}
                >
                  {submitting ? 'Creating Account & Sealing RSVP…' : 'Confirm RSVP & Create Account'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: STAMPED KEEPSAKE + ACCOUNT CREATED + +1 CLAIM LINKS */}
          {step === 5 && household && (
            <div className="keepsake-card">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
                <DoubleHappinessSeal size={68} stamped />
              </div>
              <p className="kicker">{copy.confirmedBanner}</p>
              <h2 style={{ fontSize: '2.2rem', marginTop: 8 }}>
                {household.rsvpStatus === 'attending'
                  ? `Welcome to Sedona, ${household.householdName}`
                  : `Thank You, ${household.householdName}`}
              </h2>
              <p style={{ color: 'var(--ink-soft)', maxWidth: 520, margin: '10px auto 0' }}>
                {household.rsvpStatus === 'attending'
                  ? 'Your RSVP is stamped and your Wedding Hub account is active — open your hub now for your schedule, Tlaquepaque directions, Sedona guide & games!'
                  : 'We received your response and will be thinking of you with love during our celebration.'}
              </p>

              {household.rsvpStatus === 'attending' && household.companionPassCode && (
                <div className="pass-box">
                  <p className="kicker">Your Wedding Hub Pass</p>
                  <div id="companion-pass-code" className="pass-code">
                    {household.companionPassCode}
                  </div>
                  {onAccountCreated && provisioned?.primaryAccount && (
                    <button
                      id="enter-wedding-hub-btn"
                      type="button"
                      className="btn btn-primary"
                      style={{ marginTop: 10, width: '100%' }}
                      onClick={() => onAccountCreated(provisioned.primaryAccount, household)}
                    >
                      Open My Sedona Wedding Hub →
                    </button>
                  )}
                </div>
              )}

              {/* Automatically generated linked accounts for +1 & other household guests */}
              {provisioned?.householdAccounts?.filter((a) => !a.isPrimary).length > 0 && (
                <div className="claim-links-panel">
                  <p className="kicker">Linked Guest &amp; +1 Accounts Created</p>
                  <p className="field-hint" style={{ margin: '6px 0 12px' }}>
                    Share these personal links so your partner, family, or +1 can join the app with
                    your hotel &amp; weekend schedule already synced:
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
                              Claim code: <code>{acct.claimCode}</code>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => copyClaimUrl(acct.claimCode)}
                          >
                            {copiedClaim === acct.claimCode ? 'Link Copied ✓' : 'Copy Claim Link'}
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 10,
                  marginTop: 22,
                }}
              >
                {household.rsvpStatus === 'attending' && (
                  <button
                    id="download-ics-btn"
                    type="button"
                    className="btn btn-sage"
                    onClick={() => downloadCalendarFile(wedding, household, events)}
                  >
                    Add Weekend to Calendar (.ics)
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setStep(2)}
                >
                  Edit RSVP Details
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setHousehold(null);
                    setQuery('');
                    setStep(1);
                  }}
                >
                  RSVP Another Household
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
