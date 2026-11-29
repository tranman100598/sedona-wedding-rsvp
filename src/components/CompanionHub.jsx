import React, { useState, useEffect } from 'react';
import {
  EventIllustration,
  SedonaRedRocksArt,
  DoubleHappinessSeal,
  TabIcon,
} from './Illustrations.jsx';
import { TravelConcierge } from './TravelConcierge.jsx';
import { PlayArcade } from './PlayArcade.jsx';
import { PreferencesSurvey, SIGNATURE_COCKTAILS } from './PreferencesSurvey.jsx';
import { CalendarQuickAdd } from './CalendarQuickAdd.jsx';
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

function useWeddingCountdown(includesChapel) {
  const targetIso = includesChapel
    ? '2026-10-17T15:30:00-07:00'
    : '2026-10-17T16:15:00-07:00';
  const targetMs = new Date(targetIso).getTime();
  const calc = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    return { days, hours, mins, passed: diff === 0 };
  };
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    setLeft(calc());
    const id = setInterval(() => setLeft(calc()), 60000);
    return () => clearInterval(id);
  }, [includesChapel]);
  return left;
}

export function CompanionHub({
  session,
  household,
  onHouseholdUpdated,
  wedding,
  events,
  entrees,
  lang,
  onSignOut,
  onNotify,
}) {
  const myInvitedEvents = events.filter((ev) => household.invitedEvents.includes(ev.id));
  const includesChapel = myInvitedEvents.some((ev) => ev.id === 'chapel');

  const [activeTab, setActiveTab] = useState('home'); // home | surveys | trip | explore | play
  const [expandedEventId, setExpandedEventId] = useState(myInvitedEvents[0]?.id || null);
  const [exploreFilter, setExploreFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState('');
  const [tripDraft, setTripDraft] = useState(household);
  const [savingTrip, setSavingTrip] = useState(false);

  const countdown = useWeddingCountdown(includesChapel);

  const me = household.guests.find((g) => g.id === session.guestId) || household.guests[0];
  const myEntree = entrees.find((m) => m.id === me?.entreeId);
  const myCocktail = SIGNATURE_COCKTAILS.find((c) => c.id === household.signatureCocktailVote);
  const householdAccounts = getHouseholdAccounts(household);

  const attendingCount = household.guests.filter((g) =>
    Object.values(g.eventResponses || {}).includes('attending')
  ).length;

  // Post-RSVP completion progress
  const foodDone = household.guests.some((g) => Boolean(g.entreeId));
  const barDone =
    (household.liquorPreferences && household.liquorPreferences.length > 0) ||
    Boolean(household.signatureCocktailVote);
  const travelDone = Boolean(household.lodging || household.arrivalDate);
  const completedTasks = [foodDone, barDone, travelDone].filter(Boolean).length;
  const progressPct = Math.round((completedTasks / 3) * 100);

  const filteredSpots = EXPLORE_SPOTS.filter((s) =>
    exploreFilter === 'all' ? true : s.category === exploreFilter
  );

  async function shareOrCopyClaimLink(claimCode, name) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?claim=${encodeURIComponent(claimCode)}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Tommy & Maxine — Sedona Wedding App',
          text: `Hey ${name}! Tap to join Tommy & Maxine’s Sedona wedding app with our shared hotel & schedule:`,
          url,
        });
        onNotify?.(`Shared invite link with ${name}`);
        return;
      } catch {
        // user dismissed native sheet
      }
    }
    navigator.clipboard?.writeText(url);
    setCopiedCode(claimCode);
    onNotify?.(`Copied invite link for ${name}`);
    setTimeout(() => setCopiedCode(''), 2500);
  }

  async function handleSaveTripChanges() {
    setSavingTrip(true);
    try {
      const data = await submitHouseholdRsvp(tripDraft);
      onHouseholdUpdated(data.household);
      setTripDraft(data.household);
      onNotify?.('Travel & hotel details saved!');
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
                {household.householdName} ·{' '}
                {includesChapel ? 'Family & Bridal Party · 3:30 PM' : 'Wedding Guest · 4:15 PM'}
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

        {/* TAB 1: HOME — WELCOME, CHECKLIST, EXPANDABLE TLAQUEPAQUE TIMELINE & +1 LINKS */}
        {activeTab === 'home' && (
          <div key="view-home" className="hub-stack anim-step-enter">
            <div className="stationery-card" style={{ padding: '22px 20px', textAlign: 'left' }}>
              <div className="hub-hero-grid">
                <div>
                  <p className="kicker">
                    {includesChapel
                      ? 'Family & Bridal Party · Arrive 3:30 PM'
                      : 'Wedding Guest · Arrive 4:15 PM'}
                  </p>
                  <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.55rem)', marginTop: 4 }}>
                    Welcome, {session.fullName.split(' ')[0]}
                  </h1>
                  <p style={{ color: 'var(--ink-soft)', marginTop: 6, fontSize: '0.92rem' }}>
                    {includesChapel
                      ? 'Please arrive at Tlaquepaque Chapel at 3:30 PM for our intimate Family & Bridal Party gathering before cocktail hour.'
                      : 'Please arrive at Patio de las Campanas at 4:15 PM for Cocktail Hour before our courtyard ceremony and dinner.'}
                  </p>

                  {!countdown.passed && (
                    <div className="countdown-strip" aria-label="Countdown to arrival time">
                      <div className="cd-box">
                        <strong>{countdown.days}</strong>
                        <span>Days</span>
                      </div>
                      <div className="cd-box">
                        <strong>{countdown.hours}</strong>
                        <span>Hrs</span>
                      </div>
                      <div className="cd-box">
                        <strong>{countdown.mins}</strong>
                        <span>Min</span>
                      </div>
                    </div>
                  )}

                  <div className="hub-quick-pills">
                    <span className="prefill-pill">
                      {includesChapel ? '3:30 PM · Chapel' : '4:15 PM · Cocktail Hour'}
                    </span>
                    <span className="prefill-pill">
                      Pass {household.companionPassCode || 'Confirmed'}
                    </span>
                    {household.lodging && (
                      <span className="prefill-pill">Stay: {household.lodging}</span>
                    )}
                  </div>

                  <div style={{ marginTop: 14 }}>
                    <CalendarQuickAdd
                      wedding={wedding}
                      events={myInvitedEvents}
                      household={household}
                      showWeddingDay
                      showRsvpReminder={false}
                      compact
                      onNotify={onNotify}
                    />
                  </div>
                </div>
                <div className="hub-hero-art">
                  <SedonaRedRocksArt className="hero-art-svg" />
                </div>
              </div>
            </div>

            {/* Animated Post-RSVP Checklist */}
            <div className="concierge-card">
              <div className="concierge-card-head" style={{ marginBottom: 10 }}>
                <div>
                  <p className="kicker">Your Wedding Prep</p>
                  <h3>Post-RSVP Checklist</h3>
                </div>
                <span className="prefill-pill">{completedTasks} / 3 complete</span>
              </div>

              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <div className="checklist-grid" style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className={`checklist-item ${foodDone ? 'done' : ''}`}
                  onClick={() => setActiveTab('surveys')}
                >
                  <span className="checklist-status">{foodDone ? '✓ Done' : 'Step 1'}</span>
                  <strong>Dinner &amp; Allergies</strong>
                  <span>{myEntree ? myEntree.name : 'Choose your banquet entrée'}</span>
                </button>

                <button
                  type="button"
                  className={`checklist-item ${barDone ? 'done' : ''}`}
                  onClick={() => setActiveTab('surveys')}
                >
                  <span className="checklist-status">{barDone ? '✓ Done' : 'Step 2'}</span>
                  <strong>Liquor &amp; Open Bar</strong>
                  <span>
                    {barDone
                      ? `${household.liquorPreferences?.slice(0, 2).join(', ') || myCocktail?.name || 'Saved'}`
                      : 'Vote on spirits & signature drinks'}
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
                  <span className="checklist-status">{travelDone ? '✓ Done' : 'Step 3'}</span>
                  <strong>Flights, Car &amp; Hotel</strong>
                  <span>
                    {household.lodging
                      ? `${household.lodging} (${formatNiceDate(household.arrivalDate) || 'Saved'})`
                      : 'Prefilled bookings near Tlaquepaque'}
                  </span>
                </button>
              </div>
            </div>

            {/* Compact Expandable Tlaquepaque Timeline (Zero wall of text on phones!) */}
            <div className="concierge-card">
              <div className="concierge-card-head">
                <div>
                  <p className="kicker">Tap Any Moment for Details</p>
                  <h3>Tlaquepaque Wedding Day Schedule</h3>
                </div>
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Venue Map ↗
                </a>
              </div>

              <div className="timeline-stack">
                {myInvitedEvents.map((ev, index) => {
                  const isOpen = expandedEventId === ev.id;
                  const status = me?.eventResponses?.[ev.id] || 'attending';
                  const title =
                    lang === 'vi' ? ev.titleVi : lang === 'zh' ? ev.titleZh : ev.titleEn;

                  return (
                    <div
                      key={ev.id}
                      className={`timeline-item ${isOpen ? 'open' : ''}`}
                      style={{ '--stagger': `${index * 45}ms` }}
                    >
                      <button
                        type="button"
                        className="timeline-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedEventId(isOpen ? null : ev.id)}
                      >
                        <div className="timeline-left">
                          <EventIllustration type={ev.illustration} />
                          <div>
                            <div className="event-day" style={{ marginBottom: 2 }}>
                              {ev.timeLabel}
                            </div>
                            <div className="timeline-title">{title}</div>
                            <div className="timeline-spot">
                              {ev.venue.replace(', Tlaquepaque', '')}
                            </div>
                          </div>
                        </div>
                        <div className="timeline-right">
                          <span className={`status-badge status-${status}`}>{status}</span>
                          <span className="timeline-chevron" aria-hidden="true">
                            {isOpen ? '−' : '+'}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="timeline-body anim-step-enter">
                          <p className="event-subtitles" style={{ marginBottom: 6 }}>
                            {ev.titleVi} · {ev.titleZh}
                          </p>
                          <p className="event-desc">{ev.description}</p>
                          <div className="event-meta-list">
                            <span><strong>Location:</strong> {ev.venue}</span>
                            <span><strong>Attire:</strong> {ev.attire}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Food Preview + Linked +1 Accounts */}
            <div className="form-grid-2">
              <div className="concierge-card">
                <p className="kicker">Linked Party Accounts</p>
                <h3 style={{ fontSize: '1.4rem', marginTop: 3 }}>
                  Your Household &amp; +1 Access
                </h3>
                <p className="field-hint" style={{ margin: '6px 0 12px' }}>
                  Send a 1-tap link so your partner, family, or +1 gets their own app login synced
                  with your trip.
                </p>

                <div className="leaderboard-list">
                  {householdAccounts.map((acct) => (
                    <div key={acct.key} className="leaderboard-row">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                          {acct.fullName}
                          {acct.guestId === session.guestId ? ' (You)' : ''}
                          {acct.isPlusOne ? ' · +1' : ''}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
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
                          onClick={() => shareOrCopyClaimLink(acct.claimCode, acct.fullName)}
                        >
                          {copiedCode === acct.claimCode
                            ? 'Copied ✓'
                            : navigator.share
                              ? 'Text Link'
                              : 'Share Link'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="concierge-card">
                <p className="kicker">Food &amp; Open Bar Highlights</p>
                <h3 style={{ fontSize: '1.4rem', marginTop: 3, marginBottom: 10 }}>
                  What You’ll Eat &amp; Sip
                </h3>
                {WEEKEND_FOOD_HIGHLIGHTS.map((block) => (
                  <div key={block.event} style={{ marginBottom: 10 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--terracotta-deep)' }}>
                      {block.event}
                    </div>
                    <ul style={{ margin: '3px 0 0', paddingLeft: 18, fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
                      {block.items.map((item) => (
                        <li key={item} style={{ marginBottom: 2 }}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: POST-RSVP SURVEYS (FOOD, LIQUOR/BAR, MUSIC, ATTENDANCE) */}
        {activeTab === 'surveys' && (
          <div key="view-surveys" className="anim-step-enter">
            <PreferencesSurvey
              household={household}
              onHouseholdUpdated={(updated) => {
                onHouseholdUpdated(updated);
                setTripDraft(updated);
              }}
              entrees={entrees}
              events={events}
              wedding={wedding}
              onNotify={onNotify}
            />
          </div>
        )}

        {/* TAB 3: MY TRIP — VENUE DIRECTIONS, HOTEL, PREFILLED FLIGHTS & CARS */}
        {activeTab === 'trip' && (
          <div key="view-trip" className="hub-stack anim-step-enter">
            <div className="concierge-card">
              <div className="concierge-card-head">
                <div>
                  <p className="kicker">Our Venue</p>
                  <h3>{VENUE_INFO.name}</h3>
                </div>
                <span className="prefill-pill">Oak Creek · SR-179</span>
              </div>
              <p className="field-hint" style={{ marginBottom: 12 }}>
                <strong>Address:</strong> {VENUE_INFO.address} · Shuttle loops between Los Abrigados,
                Arabella, L’Auberge, Amara, and Tlaquepaque on wedding day.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Google Maps ↗
                </a>
                <a
                  href={`https://maps.apple.com/?daddr=${encodeURIComponent(VENUE_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Apple Maps ↗
                </a>
              </div>
            </div>

            <TravelConcierge
              household={tripDraft}
              setHousehold={setTripDraft}
              attendingCount={attendingCount}
              wedding={wedding}
              onNotify={onNotify}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary btn-shimmer"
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
          <div key="view-explore" className="hub-stack anim-step-enter">
            <div className="hub-intro-card">
              <p className="kicker">Sedona Local Guide</p>
              <h2>What to Explore Around Tlaquepaque</h2>
              <p style={{ color: 'var(--ink-soft)', marginTop: 6, fontSize: '0.92rem' }}>
                Tommy &amp; Maxine’s favorite trails, sunset overlooks, cozy tea &amp; coffee stops,
                and scenic drives — all with exact drive times from Tlaquepaque.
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
        {activeTab === 'play' && (
          <div key="view-play" className="anim-step-enter">
            <PlayArcade session={session} onNotify={onNotify} />
          </div>
        )}
      </div>

      {/* Native-feeling Sticky Mobile Bottom Tab Bar with 2D Monoline Icons */}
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
            <span className="mobile-tab-icon-wrap">
              <TabIcon id={t.id} />
            </span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
