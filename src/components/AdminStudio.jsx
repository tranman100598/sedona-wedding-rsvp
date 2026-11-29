import React, { useState, useEffect } from 'react';
import {
  adminAuth,
  getAdminOverview,
  adminAddHousehold,
  adminDeleteHousehold,
  adminUpdateWedding,
  downloadAdminCsv,
} from '../lib/api.js';

export function AdminStudio({ wedding, events, onWeddingUpdated }) {
  const [pin, setPin] = useState('');
  const [authedPin, setAuthedPin] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState('overview'); // overview | guests | settings
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');

  // Guest filter & new household form
  const [filter, setFilter] = useState('');
  const [newHousehold, setNewHousehold] = useState({
    householdName: '',
    inviteCode: '',
    email: '',
    guestNamesText: '',
    allowPlusOne: false,
    invitedEvents: events.filter((e) => e.defaultInvited).map((e) => e.id),
  });

  // Editable wedding settings
  const [settingsForm, setSettingsForm] = useState({ ...wedding, newAdminPin: '' });

  useEffect(() => {
    setSettingsForm({ ...wedding, newAdminPin: '' });
  }, [wedding]);

  async function fetchOverview(activePin) {
    setLoading(true);
    try {
      setData(await getAdminOverview(activePin));
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    const ok = await adminAuth(pin);
    if (!ok) {
      setAuthError('Incorrect PIN. Default demo PIN is 8888.');
      return;
    }
    setAuthedPin(pin);
    await fetchOverview(pin);
  }

  async function handleAddHousehold(e) {
    e.preventDefault();
    setNotice('');
    const guestNames = newHousehold.guestNamesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const out = await adminAddHousehold(authedPin, {
        householdName: newHousehold.householdName,
        inviteCode: newHousehold.inviteCode,
        email: newHousehold.email,
        guestNames,
        allowPlusOne: newHousehold.allowPlusOne,
        invitedEvents: newHousehold.invitedEvents,
      });
      setNewHousehold({
        householdName: '',
        inviteCode: '',
        email: '',
        guestNamesText: '',
        allowPlusOne: false,
        invitedEvents: events.filter((ev) => ev.defaultInvited).map((ev) => ev.id),
      });
      setNotice(`Added "${out.household.householdName}" (Code: ${out.household.inviteCode}).`);
      await fetchOverview(authedPin);
    } catch (err) {
      setNotice(err.message || 'Could not add household.');
    }
  }

  async function handleDeleteHousehold(id, name) {
    if (!window.confirm(`Remove ${name} from the guest list?`)) return;
    await adminDeleteHousehold(authedPin, id);
    await fetchOverview(authedPin);
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    setNotice('');
    const payload = {
      ...settingsForm,
      adminPin: settingsForm.newAdminPin || undefined,
    };
    const ok = await adminUpdateWedding(authedPin, payload);
    if (ok) {
      if (settingsForm.newAdminPin) setAuthedPin(settingsForm.newAdminPin);
      setNotice('Wedding invitation details updated live.');
      onWeddingUpdated();
    }
  }

  function copyInviteLink(code) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const link = `${base}?code=${encodeURIComponent(code)}`;
    navigator.clipboard?.writeText(link);
    setNotice(`Copied direct RSVP link for ${code}: ${link}`);
  }

  if (!authedPin) {
    return (
      <section className="admin-section">
        <div className="container">
          <div className="rsvp-shell" style={{ maxWidth: 460, textAlign: 'center' }}>
            <p className="kicker">Host Studio</p>
            <h2 style={{ fontSize: '2.1rem', marginTop: 6 }}>Couple &amp; Planner Access</h2>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginTop: 8 }}>
              Manage your invited households, track Sedona catering &amp; tea ceremony headcounts,
              and customize your wedding details.
            </p>
            {authError && <div className="alert-banner alert-error">{authError}</div>}
            <form onSubmit={handleLogin} style={{ marginTop: 20 }}>
              <input
                id="admin-pin-input"
                type="password"
                className="input"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter Host PIN (demo: 8888)"
                style={{ textAlign: 'center', letterSpacing: '0.2em' }}
              />
              <button
                id="admin-pin-submit"
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 12 }}
              >
                Unlock Host Studio
              </button>
            </form>
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 14 }}>
              Demo Host PIN: <strong>8888</strong> (changeable anytime in Settings)
            </p>
          </div>
        </div>
      </section>
    );
  }

  const filteredHouseholds = (data?.households || []).filter((h) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return (
      h.householdName.toLowerCase().includes(q) ||
      h.inviteCode.toLowerCase().includes(q) ||
      h.guests.some((g) => g.fullName.toLowerCase().includes(q))
    );
  });

  return (
    <section className="admin-section">
      <div className="container">
        <div className="admin-header">
          <div>
            <p className="kicker">Host Studio · Sedona Wedding</p>
            <h2 style={{ fontSize: '2.3rem', marginTop: 4 }}>
              {wedding.partnerOne} &amp; {wedding.partnerTwo}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              id="admin-export-csv"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => downloadAdminCsv(authedPin)}
            >
              Export RSVPs (.csv)
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => fetchOverview(authedPin)}
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="admin-tabs">
          {[
            ['overview', 'Overview & Catering'],
            ['guests', `Guest List (${data?.summary.totalHouseholds ?? 0})`],
            ['settings', 'Invitation Settings'],
          ].map(([key, label]) => (
            <button
              key={key}
              id={`admin-tab-${key}`}
              type="button"
              className={`tab-btn ${tab === key ? 'active' : ''}`}
              onClick={() => {
                setTab(key);
                setNotice('');
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {notice && <div className="alert-banner alert-success">{notice}</div>}
        {loading && !data && <p>Loading Host Studio…</p>}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && data && (
          <div>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-label">Guests Attending</div>
                <div className="stat-num">{data.summary.attendingGuests}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  of {data.summary.totalInvitedGuests} invited
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Households Responded</div>
                <div className="stat-num">
                  {data.summary.respondedHouseholds}/{data.summary.totalHouseholds}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {data.summary.pendingHouseholds} still pending
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Shuttle Seats Needed</div>
                <div className="stat-num">{data.summary.shuttleGuests}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Sedona venue transfers
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Dietary Notes</div>
                <div className="stat-num">{data.dietaryAlerts.length}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Flagged for catering
                </div>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="admin-panel">
                <h3>Attendance by Weekend Event</h3>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Event</th>
                        <th>Attending</th>
                        <th>Declined</th>
                        <th>Pending</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.eventStats.map((ev) => (
                        <tr key={ev.id}>
                          <td>
                            <strong>{ev.titleEn}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                              {ev.dayLabel}
                            </div>
                          </td>
                          <td>{ev.attending}</td>
                          <td>{ev.declined}</td>
                          <td>{ev.pending}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="admin-panel">
                <h3>Banquet Entrée Breakdown</h3>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Dish</th>
                        <th>Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.entreeStats.map((m) => (
                        <tr key={m.id}>
                          <td>{m.name}</td>
                          <td>
                            <strong>{m.count}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {data.dietaryAlerts.length > 0 && (
                  <div style={{ marginTop: 18 }}>
                    <p className="field-label" style={{ marginBottom: 8 }}>
                      Allergies &amp; Special Dietary Care
                    </p>
                    {data.dietaryAlerts.map((a, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '8px 10px',
                          background: 'var(--bg-paper)',
                          borderRadius: 6,
                          fontSize: '0.84rem',
                          marginBottom: 6,
                        }}
                      >
                        <strong>{a.guestName}</strong> ({a.tags.join(', ') || 'Note'})
                        {a.notes ? ` — ${a.notes}` : ''}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Open Bar & Liquor Preferences Breakdown */}
            <div className="admin-panel">
              <h3>Open Bar &amp; Liquor Preferences</h3>
              {(() => {
                const counts = {};
                const notes = [];
                for (const h of data.households || []) {
                  for (const item of h.liquorPreferences || []) {
                    counts[item] = (counts[item] || 0) + 1;
                  }
                  if (h.barNotes) notes.push({ name: h.householdName, note: h.barNotes });
                }
                const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
                return entries.length === 0 ? (
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                    No liquor or bar preferences submitted yet.
                  </p>
                ) : (
                  <div>
                    <div className="tag-row" style={{ marginTop: 0, marginBottom: 12 }}>
                      {entries.map(([drink, count]) => (
                        <span key={drink} className="prefill-pill">
                          {drink}: {count} {count === 1 ? 'party' : 'parties'}
                        </span>
                      ))}
                    </div>
                    {notes.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {notes.map((n, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: '8px 10px',
                              background: 'var(--bg-paper)',
                              borderRadius: 6,
                              fontSize: '0.84rem',
                            }}
                          >
                            <strong>{n.name}:</strong> {n.note}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            <div className="form-grid-2">
              <div className="admin-panel">
                <h3>Guest Blessings</h3>
                {data.blessings.length === 0 ? (
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                    No guest blessings yet.
                  </p>
                ) : (
                  data.blessings.map((b, i) => (
                    <blockquote
                      key={i}
                      style={{
                        margin: '0 0 12px',
                        padding: '12px 14px',
                        borderLeft: '2px solid var(--terracotta)',
                        background: 'var(--bg-paper)',
                        borderRadius: '0 6px 6px 0',
                      }}
                    >
                      <p style={{ fontSize: '0.9rem' }}>“{b.note}”</p>
                      <footer style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 6 }}>
                        — {b.householdName}
                      </footer>
                    </blockquote>
                  ))
                )}
              </div>

              <div className="admin-panel">
                <h3>Dance-Floor Song Requests</h3>
                {data.songRequests.length === 0 ? (
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                    No song requests yet.
                  </p>
                ) : (
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {data.songRequests.map((s, i) => (
                      <li key={i} style={{ marginBottom: 8, fontSize: '0.9rem' }}>
                        <strong>{s.song}</strong>{' '}
                        <span style={{ color: 'var(--ink-muted)' }}>({s.householdName})</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* GUEST LIST TAB */}
        {tab === 'guests' && data && (
          <div>
            <div className="admin-panel">
              <h3>Add Invited Household</h3>
              <form onSubmit={handleAddHousehold}>
                <div className="form-grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="add-hh-name">
                      Household Label *
                    </label>
                    <input
                      id="add-hh-name"
                      className="input"
                      required
                      value={newHousehold.householdName}
                      onChange={(e) =>
                        setNewHousehold({ ...newHousehold, householdName: e.target.value })
                      }
                      placeholder="e.g. Uncle Bao & Auntie Lan"
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="add-hh-guests">
                      Guest Names (comma separated) *
                    </label>
                    <input
                      id="add-hh-guests"
                      className="input"
                      required
                      value={newHousehold.guestNamesText}
                      onChange={(e) =>
                        setNewHousehold({ ...newHousehold, guestNamesText: e.target.value })
                      }
                      placeholder="e.g. Bao Le, Lan Le"
                    />
                  </div>
                </div>

                <div className="form-grid-2" style={{ marginTop: 12 }}>
                  <div className="field-group">
                    <label className="field-label" htmlFor="add-hh-code">
                      Custom Invite Code (optional)
                    </label>
                    <input
                      id="add-hh-code"
                      className="input"
                      value={newHousehold.inviteCode}
                      onChange={(e) =>
                        setNewHousehold({ ...newHousehold, inviteCode: e.target.value })
                      }
                      placeholder="Auto-generated if blank"
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="add-hh-email">
                      Email (optional)
                    </label>
                    <input
                      id="add-hh-email"
                      type="email"
                      className="input"
                      value={newHousehold.email}
                      onChange={(e) => setNewHousehold({ ...newHousehold, email: e.target.value })}
                      placeholder="family@example.com"
                    />
                  </div>
                </div>

                <div style={{ marginTop: 14 }}>
                  <p className="field-label" style={{ marginBottom: 8 }}>
                    Invited Weekend Events (e.g., restrict Morning Tea Ceremony to family)
                  </p>
                  <div className="tag-row">
                    {events.map((ev) => {
                      const checked = newHousehold.invitedEvents.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          className={`diet-tag ${checked ? 'selected' : ''}`}
                          onClick={() =>
                            setNewHousehold((prev) => ({
                              ...prev,
                              invitedEvents: checked
                                ? prev.invitedEvents.filter((id) => id !== ev.id)
                                : [...prev.invitedEvents, ev.id],
                            }))
                          }
                        >
                          {ev.titleEn}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    marginTop: 16,
                  }}
                >
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem' }}>
                    <input
                      type="checkbox"
                      checked={newHousehold.allowPlusOne}
                      onChange={(e) =>
                        setNewHousehold({ ...newHousehold, allowPlusOne: e.target.checked })
                      }
                    />
                    Include an unnamed Plus-One slot
                  </label>
                  <button id="add-household-submit" type="submit" className="btn btn-primary btn-sm">
                    Add Household
                  </button>
                </div>
              </form>
            </div>

            <div className="admin-panel">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <h3>Invited Households</h3>
                <input
                  className="input"
                  style={{ maxWidth: 280 }}
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Search guest or code…"
                />
              </div>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Household &amp; Guests</th>
                      <th>Invite Code</th>
                      <th>Status</th>
                      <th>Companion Pass</th>
                      <th>Lodging</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHouseholds.map((h) => (
                      <tr key={h.id}>
                        <td>
                          <strong>{h.householdName}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                            {h.guests.map((g) => g.fullName).join(', ')}
                          </div>
                        </td>
                        <td>
                          <code>{h.inviteCode}</code>
                        </td>
                        <td>
                          <span className={`status-badge status-${h.rsvpStatus}`}>
                            {h.rsvpStatus}
                          </span>
                        </td>
                        <td>{h.companionPassCode || '—'}</td>
                        <td>{h.lodging || '—'}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ marginRight: 6 }}
                            onClick={() => copyInviteLink(h.inviteCode)}
                          >
                            Copy Link
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleDeleteHousehold(h.id, h.householdName)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === 'settings' && (
          <div className="admin-panel">
            <h3>Customize Your Wedding Invitation</h3>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginBottom: 18 }}>
              Update your names, Sedona venue, date, and welcome story — changes apply immediately
              to the guest RSVP site.
            </p>
            <form onSubmit={handleSaveSettings}>
              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label">Partner One</label>
                  <input
                    className="input"
                    value={settingsForm.partnerOne}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, partnerOne: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Partner Two</label>
                  <input
                    className="input"
                    value={settingsForm.partnerTwo}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, partnerTwo: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Monogram</label>
                  <input
                    className="input"
                    value={settingsForm.monogram}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, monogram: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Wedding Weekend Dates</label>
                  <input
                    className="input"
                    value={settingsForm.weddingDateLabel}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, weddingDateLabel: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Venue Name</label>
                  <input
                    className="input"
                    value={settingsForm.venueName}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, venueName: e.target.value })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">RSVP Deadline</label>
                  <input
                    className="input"
                    value={settingsForm.rsvpDeadline}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, rsvpDeadline: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="field-group" style={{ marginTop: 14 }}>
                <label className="field-label">Story Heading</label>
                <input
                  className="input"
                  value={settingsForm.storyHeading}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, storyHeading: e.target.value })
                  }
                />
              </div>

              <div className="field-group" style={{ marginTop: 14 }}>
                <label className="field-label">Story Message</label>
                <textarea
                  className="textarea"
                  value={settingsForm.storyBody}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, storyBody: e.target.value })
                  }
                />
              </div>

              <div className="form-grid-2" style={{ marginTop: 14 }}>
                <div className="field-group">
                  <label className="field-label">New Host PIN (leave blank to keep current)</label>
                  <input
                    type="password"
                    className="input"
                    value={settingsForm.newAdminPin}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, newAdminPin: e.target.value })
                    }
                    placeholder="••••"
                  />
                </div>
                <div className="field-group" style={{ justifyContent: 'flex-end' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
                    <input
                      type="checkbox"
                      checked={settingsForm.allowOpenRsvp}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, allowOpenRsvp: e.target.checked })
                      }
                    />
                    Allow guests not on the list to self-register an RSVP
                  </label>
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <button id="save-settings-btn" type="submit" className="btn btn-primary">
                  Save Invitation Settings
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
