import React, { useState } from 'react';
import {
  EventIllustration,
  SedonaRedRocksArt,
  DoubleHappinessSeal,
} from './Illustrations.jsx';
import { TravelConcierge } from './TravelConcierge.jsx';
import { PlayArcade } from './PlayArcade.jsx';
import { PreferencesSurvey, SIGNATURE_COCKTAILS } from './PreferencesSurvey.jsx';
import {
  VENUE_INFO,
  formatNiceDate,
} from '../lib/travelConcierge.js';
import {
  EXPLORE_SPOTS,
  WEEKEND_FOOD_HIGHLIGHTS,
  DESERT_TIPS,
} from '../lib/sedonaData.js';
import { getHouseholdAccounts } from '../lib/companionStore.js';
import { submitHouseholdRsvp } from '../lib/api.js';

export function CompanionHub({
  session,
  household,
  onHouseholdUpdated,
  wedding,
  events,
  entrees,
  lang,
  onSignOut,
}) {
  const [activeTab, setActiveTab] = useState('home'); // home | surveys | trip | explore | play
  const [exploreFilter, setExploreFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState('');
  const [tripDraft, setTripDraft] = useState(household);
  const [savingTrip, setSavingTrip] = useState(false);
  const [tripSavedMsg, setTripSavedMsg] = useState('');

  const me = household.guests.find((g) => g.id === session.guestId) || household.guests[0];
  const myInvitedEvents = events.filter((ev) => household.invitedEvents.includes(ev.id));
  const myEntree = entrees.find((m) => m.id === me?.entreeId);
  const myCocktail = SIGNATURE_COCKTAILS.find((c) => c.id === household.signatureCocktailVote);
  const householdAccounts = getHouseholdAccounts(household);

  const attendingCount = household.guests.filter((g) =>
    Object.values(g.eventResponses || {}).includes('attending')
  ).length;

  // Post-RSVP completion checklist
  const foodDone = household.guests.some((g) => Boolean(g.entreeId));
  const barDone =
    (household.liquorPreferences && household.liquorPreferences.length > 0) ||
    Boolean(household.signatureCocktailVote);
  const travelDone = Boolean(household.lodging || household.arrivalDate);
  const completedTasks = [foodDone, barDone, travelDone].filter(Boolean).length;

  const filteredSpots = EXPLORE_SPOTS.filter((s) =>
    exploreFilter === 'all' ? true : s.category === exploreFilter
  );

  function copyClaimLink(claimCode) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?claim=${encodeURIComponent(claimCode)}`;
    navigator.clipboard?.writeText(url);
    setCopiedCode(claimCode);
    setTimeout(() => setCopiedCode(''), 2500);
  }

  async function handleSaveTripChanges() {
    setSavingTrip(true);
    setTripSavedMsg('');
    try {
      const data = await submitHouseholdRsvp(tripDraft);
      onHouseholdUpdated(data.household);
      setTripDraft(data.household);
      setTripSavedMsg('Your travel & hotel choices are saved!');
    } finally {
      setSavingTrip(false);
    }
  }

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'surveys', label: 'Food & Bar' },
    { id: 'trip', label: 'My Trip' },
    { id: 'explore', label: 'Explore' },
    { id: 'play', label: 'Play' },
  ];

  return (
    <div className="hub-page">
      <div className="container">
        {/* Desktop Hub Tab Strip */}
        <div className="hub-top-bar">
          <div className="hub-user-badge">
            <DoubleHappinessSeal size={30} />
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{session.fullName}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                {household.householdName} · Pass {household.companionPassCode || household.inviteCode}
              </div>
            </div>
          </div>

          <div className="hub-desktop-tabs" role="tablist" aria-label="Wedding Companion tabs">
            {tabs.map((t) => (
              <button
                key={t.id}
                id={`hub-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`hub-tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(t.id);
                  if (t.id === 'trip') setTripDraft(household);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button type="button" className="btn btn-ghost btn-sm" onClick={onSignOut}>
            Sign Out
          </button>
        </div>

        {/* TAB 1: HOME — CHECKLIST, SCHEDULE, FOOD/BAR SUMMARY & +1 ACCOUNTS */}
        {activeTab === 'home' && (
          <div className="hub-stack">
            <div className="stationery-card" style={{ padding: '26px 22px', textAlign: 'left' }}>
              <div className="hub-hero-grid">
                <div>
                  <p className="kicker">RSVP Confirmed · {wedding.weddingDateLabel}</p>
                  <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', marginTop: 6 }}>
                    Welcome, {session.fullName.split(' ')[0]}
                  </h1>
                  <p style={{ color: 'var(--ink-soft)', marginTop: 8, fontSize: '0.94rem' }}>
                    You’re all set for <strong>{wedding.partnerOne} &amp; {wedding.partnerTwo}</strong>’s
                    celebration at <strong>{wedding.venueName}</strong>. Complete your weekend
                    surveys below whenever you’re ready!
                  </p>
                  <div className="hub-quick-pills">
                    <span className="prefill-pill">
                      Pass: {household.companionPassCode || 'Confirmed'}
                    </span>
                    <span className="prefill-pill">
                      Surveys: {completedTasks}/3 Complete
                    </span>
                    {household.lodging && (
                      <span className="prefill-pill">Hotel: {household.lodging}</span>
                    )}
                  </div>
                </div>
                <div className="hub-hero-art">
                  <SedonaRedRocksArt className="hero-art-svg" />
                </div>
              </div>
            </div>

            {/* Post-RSVP Action Checklist */}
            <div className="concierge-card">
              <div className="concierge-card-head">
                <div>
                  <p className="kicker">Unlocked After RSVP</p>
                  <h3>Your Wedding Weekend Checklist</h3>
                </div>
                <span className="prefill-pill">{completedTasks} of 3 done</span>
              </div>

              <div className="checklist-grid">
                <button
                  type="button"
                  className={`checklist-item ${foodDone ? 'done' : ''}`}
                  onClick={() => setActiveTab('surveys')}
                >
                  <span className="checklist-status">{foodDone ? '✓ Done' : 'To Do'}</span>
                  <strong>Food &amp; Allergy Survey</strong>
                  <span>
                    {myEntree ? myEntree.name : 'Pick your Saturday banquet entrée & allergies'}
                  </span>
                </button>

                <button
                  type="button"
                  className={`checklist-item ${barDone ? 'done' : ''}`}
                  onClick={() => setActiveTab('surveys')}
                >
                  <span className="checklist-status">{barDone ? '✓ Done' : 'To Do'}</span>
                  <strong>Liquor &amp; Open Bar Survey</strong>
                  <span>
                    {barDone
                      ? `${household.liquorPreferences?.slice(0, 2).join(', ') || myCocktail?.name || 'Saved'}`
                      : 'Tell us your favorite spirits, wine, or mocktails'}
                  </span>
                </button>

                <button
                  type="button"
                  className={`checklist-item ${travelDone ? 'done' : ''}`}
                  onClick={() => {
                    setTripDraft(household);
                    setActiveTab('trip');
                  }}
                >
                  <span className="checklist-status">{travelDone ? '✓ Done' : 'To Do'}</span>
                  <strong>Flights, Car &amp; Hotel Near Tlaquepaque</strong>
                  <span>
                    {household.lodging
                      ? `${household.lodging} (${formatNiceDate(household.arrivalDate) || 'Dates saved'})`
                      : 'One-click prefilled flight, rental car & hotel links'}
                  </span>
                </button>
              </div>
            </div>

            {/* Personalized Weekend Schedule */}
            <div className="concierge-card">
              <div className="concierge-card-head">
                <div>
                  <p className="kicker">Your Personalized Itinerary</p>
                  <h3>Weekend Events at Tlaquepaque</h3>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setTripDraft(household);
                    setActiveTab('trip');
                  }}
                >
                  Venue Directions &amp; Hotel →
                </button>
              </div>

              <div className="events-grid">
                {myInvitedEvents.map((ev) => {
                  const status = me?.eventResponses?.[ev.id] || 'attending';
                  const title =
                    lang === 'vi' ? ev.titleVi : lang === 'zh' ? ev.titleZh : ev.titleEn;
                  return (
                    <article key={ev.id} className="event-card" style={{ padding: 20 }}>
                      <EventIllustration type={ev.illustration} />
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                          <p className="event-day">{ev.dayLabel} · {ev.timeLabel}</p>
                          <span className={`status-badge status-${status}`}>{status}</span>
                        </div>
                        <h3 style={{ fontSize: '1.3rem' }}>{title}</h3>
                        <p className="event-desc" style={{ marginTop: 6 }}>{ev.description}</p>
                        <div className="event-meta-list">
                          <span><strong>Spot:</strong> {ev.venue}</span>
                          <span><strong>Attire:</strong> {ev.attire}</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Food/Bar Preview + Linked Household & +1 Accounts */}
            <div className="form-grid-2">
              <div className="concierge-card">
                <p className="kicker">Food &amp; Open Bar Highlights</p>
                <h3 style={{ fontSize: '1.45rem', marginTop: 3, marginBottom: 12 }}>
                  What You’ll Eat &amp; Sip
                </h3>
                {WEEKEND_FOOD_HIGHLIGHTS.map((block) => (
                  <div key={block.event} style={{ marginBottom: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--terracotta-deep)' }}>
                      {block.event}
                    </div>
                    <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                      {block.items.map((item) => (
                        <li key={item} style={{ marginBottom: 3 }}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 6 }}
                  onClick={() => setActiveTab('surveys')}
                >
                  Open Food &amp; Liquor Surveys →
                </button>
              </div>

              <div className="concierge-card">
                <p className="kicker">Linked Party Accounts</p>
                <h3 style={{ fontSize: '1.45rem', marginTop: 3 }}>
                  Your Household &amp; +1 Access
                </h3>
                <p className="field-hint" style={{ margin: '6px 0 14px' }}>
                  Share a claim link with your partner, family member, or +1 so they get their own
                  app login linked to your shared Sedona trip.
                </p>

                <div className="leaderboard-list">
                  {householdAccounts.map((acct) => (
                    <div key={acct.key} className="leaderboard-row">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                          {acct.fullName}
                          {acct.guestId === session.guestId ? ' (You)' : ''}
                          {acct.isPlusOne ? ' · +1' : ''}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {acct.status === 'active'
                            ? `Active · ${acct.email || acct.inviteCode}`
                            : `Ready to claim · ${acct.claimCode}`}
                        </div>
                      </div>
                      {acct.status === 'active' ? (
                        <span className="status-badge status-attending">Active</span>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => copyClaimLink(acct.claimCode)}
                        >
                          {copiedCode === acct.claimCode ? 'Link Copied ✓' : 'Share Link'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: POST-RSVP SURVEYS (FOOD, LIQUOR/BAR, MUSIC, ATTENDANCE) */}
        {activeTab === 'surveys' && (
          <PreferencesSurvey
            household={household}
            onHouseholdUpdated={(updated) => {
              onHouseholdUpdated(updated);
              setTripDraft(updated);
            }}
            entrees={entrees}
            events={events}
            wedding={wedding}
          />
        )}

        {/* TAB 3: MY TRIP — VENUE DIRECTIONS, HOTEL, PREFILLED FLIGHTS & CARS */}
        {activeTab === 'trip' && (
          <div className="hub-stack">
            <div className="concierge-card">
              <div className="concierge-card-head">
                <div>
                  <p className="kicker">Getting to the Venue</p>
                  <h3>{VENUE_INFO.name}</h3>
                </div>
                <span className="prefill-pill">Oak Creek · SR-179</span>
              </div>
              <p className="field-hint" style={{ marginBottom: 14 }}>
                <strong>Address:</strong> {VENUE_INFO.address} · Complimentary wedding shuttle loops
                between Los Abrigados, Arabella, L’Auberge, Amara, and Tlaquepaque on Saturday evening.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Open in Google Maps ↗
                </a>
                <a
                  href={`https://maps.apple.com/?daddr=${encodeURIComponent(VENUE_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Open in Apple Maps ↗
                </a>
              </div>
            </div>

            {tripSavedMsg && <div className="alert-banner alert-success">{tripSavedMsg}</div>}

            <TravelConcierge
              household={tripDraft}
              setHousehold={setTripDraft}
              attendingCount={attendingCount}
              wedding={wedding}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={savingTrip}
                onClick={handleSaveTripChanges}
              >
                {savingTrip ? 'Saving Trip Updates…' : 'Save Travel & Hotel Details'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: EXPLORE SEDONA */}
        {activeTab === 'explore' && (
          <div className="hub-stack">
            <div className="hub-intro-card">
              <p className="kicker">Sedona Local Guide</p>
              <h2>What to Explore Around Tlaquepaque</h2>
              <p style={{ color: 'var(--ink-soft)', marginTop: 6, fontSize: '0.92rem' }}>
                Tommy &amp; Maxine’s favorite red-rock trails, sunset overlooks, cozy tea &amp; coffee
                stops, and scenic drives — all with drive times from our venue.
              </p>
              <div className="tag-row" style={{ marginTop: 14 }}>
                {[
                  ['all', 'All Picks'],
                  ['hikes', 'Hikes & Views'],
                  ['food', 'Dining & Village'],
                  ['coffee', 'Coffee & Tea'],
                  ['daytrips', 'Scenic Drives'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`diet-tag ${exploreFilter === key ? 'selected' : ''}`}
                    onClick={() => setExploreFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hotel-grid">
              {filteredSpots.map((spot) => (
                <article key={spot.id} className="hotel-card">
                  <div>
                    <div className="hotel-distance">
                      {spot.distance} · {spot.tag}
                    </div>
                    <h3 className="hotel-name">{spot.name}</h3>
                    <p className="hotel-vibe" style={{ marginTop: 6 }}>{spot.description}</p>
                    <p className="explore-tip">
                      <strong>Tip:</strong> {spot.tip}
                    </p>
                  </div>
                  <div className="hotel-actions">
                    <a
                      href={spot.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hotel-ext-link"
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="concierge-card">
              <p className="kicker">Good to Know</p>
              <h3 style={{ fontSize: '1.4rem', marginTop: 3, marginBottom: 12 }}>
                Sedona Desert Essentials
              </h3>
              <div className="form-grid-2">
                {DESERT_TIPS.map((t) => (
                  <div
                    key={t.label}
                    style={{
                      padding: '10px 12px',
                      background: 'var(--bg-card)',
                      borderRadius: 8,
                      border: '1px solid var(--line)',
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--terracotta-deep)' }}>
                      {t.label}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', marginTop: 3 }}>
                      {t.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PLAY — INTERACTIVE WEDDING GAMES */}
        {activeTab === 'play' && <PlayArcade session={session} />}
      </div>

      {/* Native-feeling Sticky Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile app navigation">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`mobile-tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(t.id);
              if (t.id === 'trip') setTripDraft(household);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="mobile-tab-dot" aria-hidden="true" />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
