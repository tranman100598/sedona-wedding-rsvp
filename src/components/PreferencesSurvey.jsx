import React, { useState } from 'react';
import { submitHouseholdRsvp } from '../lib/api.js';
import { provisionHouseholdAccounts } from '../lib/companionStore.js';

const DIETARY_OPTIONS = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Nut Allergy',
  'Shellfish Allergy',
  'Dairy-Free',
];

export const LIQUOR_OPTIONS = [
  'Cognac / Hennessy',
  'Tequila / Mezcal',
  'Whiskey / Bourbon',
  'Gin',
  'Vodka',
  'Rum',
  'Sake / Soju',
  'Red Wine',
  'White / Rosé Wine',
  'Beer / Seltzer',
  'Mocktails & Boba Tea Only',
];

export const SIGNATURE_COCKTAILS = [
  {
    id: 'oolong-old-fashioned',
    name: 'Oolong Boba Old Fashioned',
    note: 'Toasted Taiwanese oolong bourbon, brown sugar bitters, orange peel',
  },
  {
    id: 'lychee-prickly-spritz',
    name: 'Lychee Prickly-Pear Spritz',
    note: 'Bright Sedona cactus pear, floral lychee, crisp sparkling wine',
  },
  {
    id: 'tamarind-margarita',
    name: 'Spicy Tamarind Margarita',
    note: 'Blanco tequila, Vietnamese tamarind-lime, Tajín desert rim',
  },
  {
    id: 'caphe-espresso-martini',
    name: 'Cà Phê Espresso Martini',
    note: 'Slow-drip Vietnamese robusta coffee, vodka, lightly sweetened cream',
  },
  {
    id: 'jasmine-desert-mocktail',
    name: 'Jasmine Citrus Cooler (Zero-Proof)',
    note: 'Cold-brew jasmine tea, yuzu, desert honey & sparkling water',
  },
];

export function PreferencesSurvey({
  household,
  onHouseholdUpdated,
  entrees,
  events,
  wedding,
  onNotify,
}) {
  const [draft, setDraft] = useState(() => ({
    ...household,
    liquorPreferences: household.liquorPreferences || [],
    signatureCocktailVote: household.signatureCocktailVote || '',
    barNotes: household.barNotes || '',
  }));
  const [section, setSection] = useState('food'); // food | bar | music | attendance
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const attendingGuests = draft.guests.filter((g) =>
    Object.values(g.eventResponses || {}).includes('attending')
  );
  const invitedEventObjects = events.filter((ev) => draft.invitedEvents.includes(ev.id));

  function updateGuest(guestId, updater) {
    setDraft((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => (g.id === guestId ? updater(g) : g)),
    }));
  }

  function toggleLiquor(item) {
    setDraft((prev) => {
      const curr = prev.liquorPreferences || [];
      return {
        ...prev,
        liquorPreferences: curr.includes(item)
          ? curr.filter((x) => x !== item)
          : [...curr, item],
      };
    });
  }

  async function handleSave() {
    setSaving(true);
    setSavedNotice('');
    try {
      const data = await submitHouseholdRsvp(draft);
      provisionHouseholdAccounts({
        household: data.household,
        primaryGuestId: data.household.guests[0]?.id,
        email: data.household.email,
      });
      onHouseholdUpdated(data.household);
      setDraft({
        ...data.household,
        liquorPreferences: data.household.liquorPreferences || [],
        signatureCocktailVote: data.household.signatureCocktailVote || '',
        barNotes: data.household.barNotes || '',
      });
      setSavedNotice('All preferences saved for Tommy & Maxine!');
      onNotify?.('Preferences saved!');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="hub-stack">
      <div className="hub-intro-card">
        <p className="kicker">Post-RSVP Guest Surveys</p>
        <h2>Food, Liquor &amp; Weekend Preferences</h2>
        <p style={{ color: 'var(--ink-soft)', marginTop: 6, fontSize: '0.92rem' }}>
          Now that you’re coming to Sedona, help us customize your banquet dinner, stock the open
          bar with your favorite spirits, and build the dance-floor playlist.
        </p>

        <div className="tag-row" style={{ marginTop: 14 }}>
          {[
            ['food', '1. Food & Allergies'],
            ['bar', '2. Liquor & Bar'],
            ['music', '3. Music & Wishes'],
            ['attendance', 'Edit Attendance / +1'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`diet-tag ${section === key ? 'selected' : ''}`}
              onClick={() => {
                setSection(key);
                setSavedNotice('');
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {savedNotice && <div className="alert-banner alert-success">{savedNotice}</div>}

      {/* SECTION 1: FOOD & DIETARY */}
      {section === 'food' && (
        <div className="concierge-card">
          <p className="kicker">Saturday Evening Banquet</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: 4, marginBottom: 14 }}>
            Choose Your Entrée &amp; Dietary Care
          </h3>

          {attendingGuests.length === 0 ? (
            <p className="field-hint">
              No guests in your household are currently marked attending. Update attendance in the{' '}
              <strong>Edit Attendance / +1</strong> tab above if plans changed!
            </p>
          ) : (
            attendingGuests.map((guest) => (
              <div key={guest.id} className="guest-block" style={{ background: 'var(--bg-card)' }}>
                <div className="guest-name-title" style={{ marginBottom: 10 }}>
                  {guest.fullName}
                </div>

                <p className="field-label">Banquet Entrée</p>
                <div className="entree-grid">
                  {entrees.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`entree-option ${guest.entreeId === m.id ? 'selected' : ''}`}
                      onClick={() => updateGuest(guest.id, (g) => ({ ...g, entreeId: m.id }))}
                    >
                      <div className="entree-name">{m.name}</div>
                      <div className="entree-sub">{m.subtitle}</div>
                    </button>
                  ))}
                </div>

                <p className="field-label" style={{ marginTop: 14 }}>
                  Dietary Restrictions / Allergies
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

                <input
                  className="input"
                  style={{ marginTop: 10 }}
                  value={guest.allergyNotes || ''}
                  onChange={(e) =>
                    updateGuest(guest.id, (g) => ({ ...g, allergyNotes: e.target.value }))
                  }
                  placeholder="Any specific food allergies or chef notes (optional)"
                />
              </div>
            ))
          )}

          <div className="flow-footer">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? 'Saving…' : 'Save Food Choices'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSection('bar')}
            >
              Next: Liquor &amp; Bar Survey →
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: LIQUOR & BAR PREFERENCES */}
      {section === 'bar' && (
        <div className="concierge-card">
          <p className="kicker">Open Bar &amp; Cocktail Hour</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: 4 }}>
            Help Us Stock the Bar!
          </h3>
          <p className="field-hint" style={{ margin: '6px 0 16px' }}>
            Tell us what your party loves to drink during cocktail hour, toasts, and dancing so our
            bartenders have plenty ready.
          </p>

          <p className="field-label">Liquor, Wine &amp; Drink Favorites (tap all that apply)</p>
          <div className="tag-row" style={{ marginBottom: 20 }}>
            {LIQUOR_OPTIONS.map((item) => {
              const active = (draft.liquorPreferences || []).includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  className={`diet-tag ${active ? 'selected' : ''}`}
                  onClick={() => toggleLiquor(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <p className="field-label">Vote for Your Favorite Signature Cocktail</p>
          <div className="entree-grid" style={{ marginBottom: 16 }}>
            {SIGNATURE_COCKTAILS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`entree-option ${draft.signatureCocktailVote === c.id ? 'selected' : ''}`}
                onClick={() => setDraft({ ...draft, signatureCocktailVote: c.id })}
              >
                <div className="entree-name">{c.name}</div>
                <div className="entree-sub">{c.note}</div>
              </button>
            ))}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="bar-notes-input">
              Favorite Bottle, Brand, or Non-Alcoholic Request (optional)
            </label>
            <input
              id="bar-notes-input"
              className="input"
              value={draft.barNotes || ''}
              onChange={(e) => setDraft({ ...draft, barNotes: e.target.value })}
              placeholder="e.g. Casamigos Blanco, Hennessy XO, Pinot Noir, or taro milk tea!"
            />
          </div>

          <div className="flow-footer">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? 'Saving…' : 'Save Bar Preferences'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSection('music')}
            >
              Next: Music &amp; Wishes →
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: MUSIC, SHUTTLE & BLESSING */}
      {section === 'music' && (
        <div className="concierge-card">
          <p className="kicker">Dance Floor &amp; Guestbook</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: 4, marginBottom: 14 }}>
            Songs, Shuttle &amp; Warm Wishes
          </h3>

          <div className="form-grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="survey-song">
                Song That Gets You on the Dance Floor
              </label>
              <input
                id="survey-song"
                className="input"
                value={draft.songRequest || ''}
                onChange={(e) => setDraft({ ...draft, songRequest: e.target.value })}
                placeholder="Artist — Song title"
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="survey-phone">
                Mobile Number (for day-of Sedona shuttle texts)
              </label>
              <input
                id="survey-phone"
                type="tel"
                className="input"
                value={draft.phone || ''}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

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
              type="checkbox"
              checked={Boolean(draft.needsShuttle)}
              onChange={(e) => setDraft({ ...draft, needsShuttle: e.target.checked })}
            />
            <span>Reserve spots for our household on the wedding shuttle to Tlaquepaque</span>
          </label>

          <div className="field-group" style={{ marginTop: 14 }}>
            <label className="field-label" htmlFor="survey-blessing">
              Blessing or Note for {wedding.partnerOne} &amp; {wedding.partnerTwo}
            </label>
            <textarea
              id="survey-blessing"
              className="textarea"
              value={draft.blessingNote || ''}
              onChange={(e) => setDraft({ ...draft, blessingNote: e.target.value })}
              placeholder="Share a memory, marriage advice, or blessing (Chúc trăm năm hạnh phúc · 百年好合)…"
            />
          </div>

          <div className="flow-footer">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? 'Saving…' : 'Save Music & Wishes'}
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: EDIT ATTENDANCE & +1 */}
      {section === 'attendance' && (
        <div className="concierge-card">
          <p className="kicker">Household Attendance</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: 4, marginBottom: 14 }}>
            Update Attending Events or +1 Name
          </h3>

          {draft.guests.map((guest) => (
            <div key={guest.id} className="guest-block" style={{ background: 'var(--bg-card)' }}>
              <div className="guest-block-header">
                {guest.isPlusOne ? (
                  <div style={{ flex: 1 }}>
                    <label className="field-label">+1 Guest Name</label>
                    <input
                      className="input"
                      style={{ marginTop: 6 }}
                      value={guest.fullName}
                      onChange={(e) =>
                        updateGuest(guest.id, (g) => ({ ...g, fullName: e.target.value }))
                      }
                    />
                  </div>
                ) : (
                  <div className="guest-name-title">{guest.fullName}</div>
                )}
              </div>

              {invitedEventObjects.map((ev) => {
                const st = guest.eventResponses?.[ev.id] || 'attending';
                return (
                  <div key={ev.id} className="event-rsvp-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{ev.titleEn}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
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
                        Attending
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
                        Declined
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          <div className="flow-footer">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving}
              onClick={handleSave}
            >
              {saving ? 'Saving…' : 'Save Attendance Updates'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
