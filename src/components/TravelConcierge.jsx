import React, { useState } from 'react';
import {
  VENUE_INFO,
  ORIGIN_AIRPORTS,
  DESTINATION_AIRPORTS,
  TLAQUEPAQUE_HOTELS,
  formatNiceDate,
  getAvailableAirlines,
  getRentalCarLinks,
  getHotelBookingLinks,
} from '../lib/travelConcierge.js';

export function TravelConcierge({ household, setHousehold, attendingCount, wedding, onNotify }) {
  const originType = household.travelOriginType || 'out-of-state';
  const [activePanel, setActivePanel] = useState(
    originType === 'in-state' ? 'hotels' : 'flights'
  ); // flights | cars | hotels
  const [hotelFilter, setHotelFilter] = useState('all');
  const [customOrigin, setCustomOrigin] = useState(
    household.departureAirport &&
      !ORIGIN_AIRPORTS.some((a) => a.code === household.departureAirport)
      ? household.departureAirport
      : ''
  );

  const arrivalDate = household.arrivalDate || wedding.weddingIsoStart || '2026-10-16';
  const departureDate = household.departureDate || wedding.weddingIsoEnd || '2026-10-18';
  const arrivalAirport = household.arrivalAirport || 'PHX';
  const departureAirport = household.departureAirport || 'LAX';
  const flightBooked = Boolean(household.flightBooked);
  const rentalCarStatus = household.rentalCarStatus || 'need';

  const effectiveOrigin = customOrigin.trim().toUpperCase() || departureAirport;
  const pax = Math.max(1, attendingCount || 1);

  const airlines = getAvailableAirlines({
    origin: effectiveOrigin,
    dest: arrivalAirport,
    departDate: arrivalDate,
    returnDate: departureDate,
    pax,
  });

  const rentalLinks = getRentalCarLinks({
    pickupCode: arrivalAirport,
    arrivalDate,
    departureDate,
  });

  const filteredHotels = TLAQUEPAQUE_HOTELS.filter((h) =>
    hotelFilter === 'all' ? true : h.category === hotelFilter
  );

  const dateSummary = `${formatNiceDate(arrivalDate)} → ${formatNiceDate(departureDate)} · ${pax} ${
    pax === 1 ? 'guest' : 'guests'
  }`;

  const groupedAirports = ORIGIN_AIRPORTS.reduce((acc, item) => {
    if (!acc[item.region]) acc[item.region] = [];
    acc[item.region].push(item);
    return acc;
  }, {});

  const panelTabs =
    originType === 'out-of-state'
      ? [
          { id: 'flights', label: flightBooked ? '1. Flights ✓' : '1. Flights' },
          {
            id: 'cars',
            label: rentalCarStatus === 'booked' ? '2. Car Rental ✓' : '2. Car Rental',
          },
          { id: 'hotels', label: household.lodging ? '3. Hotels ✓' : '3. Hotels' },
        ]
      : [
          { id: 'hotels', label: household.lodging ? '1. Hotels Near Venue ✓' : '1. Hotels Near Venue' },
          { id: 'cars', label: '2. Driving & Car Rental' },
        ];

  const currentTab = panelTabs.some((t) => t.id === activePanel)
    ? activePanel
    : panelTabs[0].id;

  return (
    <div className="concierge-stack">
      {/* Compact Trip Origin & Shared Dates Card */}
      <div className="concierge-card">
        <div className="concierge-card-head">
          <div>
            <p className="kicker">Your Trip Details</p>
            <h3>Origin &amp; Travel Dates</h3>
          </div>
          <span className="prefill-pill">Prefilling: {dateSummary}</span>
        </div>

        <div className="origin-toggle-grid">
          <button
            id="origin-out-of-state"
            type="button"
            className={`origin-choice ${originType === 'out-of-state' ? 'selected' : ''}`}
            onClick={() => {
              setHousehold({
                ...household,
                travelOriginType: 'out-of-state',
                arrivalDate,
                departureDate,
              });
              setActivePanel('flights');
            }}
          >
            <strong>Outside Arizona</strong>
            <span>Prefilled flights, rental cars &amp; hotels</span>
          </button>

          <button
            id="origin-in-state"
            type="button"
            className={`origin-choice ${originType === 'in-state' ? 'selected' : ''}`}
            onClick={() => {
              setHousehold({
                ...household,
                travelOriginType: 'in-state',
                arrivalDate,
                departureDate,
              });
              setActivePanel('hotels');
            }}
          >
            <strong>Already in Arizona</strong>
            <span>Skip flights — directions &amp; nearby hotels</span>
          </button>
        </div>

        <div className="form-grid-2" style={{ marginTop: 14 }}>
          <div className="field-group">
            <label className="field-label" htmlFor="rsvp-arrival">
              Arrival / Check-in
            </label>
            <input
              id="rsvp-arrival"
              type="date"
              className="input"
              value={arrivalDate}
              onChange={(e) => setHousehold({ ...household, arrivalDate: e.target.value })}
            />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="rsvp-departure">
              Departure / Check-out
            </label>
            <input
              id="rsvp-departure"
              type="date"
              className="input"
              value={departureDate}
              onChange={(e) => setHousehold({ ...household, departureDate: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Sleek Segmented Switcher — 1 tap between Flights, Car Rental, and Hotels! */}
      <div className="segment-bar" role="tablist" aria-label="Travel booking tools">
        {panelTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={currentTab === t.id}
            className={`segment-btn ${currentTab === t.id ? 'active' : ''}`}
            onClick={() => setActivePanel(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* PANEL: FLIGHTS */}
      {currentTab === 'flights' && originType === 'out-of-state' && (
        <div key="panel-flights" className="concierge-card anim-step-enter">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Prefilled Flight Search</p>
              <h3>Flights Into Arizona</h3>
            </div>
          </div>

          <div className="toggle-pair" style={{ marginBottom: 16 }}>
            <button
              id="flight-not-booked-btn"
              type="button"
              className={`choice-btn accept ${!flightBooked ? 'selected' : ''}`}
              onClick={() => setHousehold({ ...household, flightBooked: false })}
            >
              Need to Book Flights
            </button>
            <button
              id="flight-booked-btn"
              type="button"
              className={`choice-btn accept ${flightBooked ? 'selected' : ''}`}
              onClick={() => setHousehold({ ...household, flightBooked: true })}
            >
              Already Booked ✓
            </button>
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="departure-airport-select">
                Flying From
              </label>
              <select
                id="departure-airport-select"
                className="select"
                value={customOrigin ? '__custom__' : departureAirport}
                onChange={(e) => {
                  if (e.target.value === '__custom__') {
                    setCustomOrigin(departureAirport || '');
                  } else {
                    setCustomOrigin('');
                    setHousehold({ ...household, departureAirport: e.target.value });
                  }
                }}
              >
                {Object.entries(groupedAirports).map(([region, list]) => (
                  <optgroup key={region} label={region}>
                    {list.map((a) => (
                      <option key={a.code} value={a.code}>
                        {a.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="__custom__">Other airport (3-letter code)…</option>
              </select>
              {customOrigin !== '' || !ORIGIN_AIRPORTS.some((a) => a.code === departureAirport) ? (
                <input
                  className="input"
                  style={{ marginTop: 8, textTransform: 'uppercase' }}
                  maxLength={3}
                  value={customOrigin}
                  onChange={(e) => {
                    const val = e.target.value.toUpperCase();
                    setCustomOrigin(val);
                    setHousehold({ ...household, departureAirport: val });
                  }}
                  placeholder="e.g. PHL, YVR"
                />
              ) : null}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="arrival-airport-select">
                Flying Into
              </label>
              <select
                id="arrival-airport-select"
                className="select"
                value={arrivalAirport}
                onChange={(e) => setHousehold({ ...household, arrivalAirport: e.target.value })}
              >
                {DESTINATION_AIRPORTS.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.name}
                  </option>
                ))}
              </select>
              <span className="field-hint">
                {DESTINATION_AIRPORTS.find((d) => d.code === arrivalAirport)?.driveNote}
              </span>
            </div>
          </div>

          {!flightBooked ? (
            <div style={{ marginTop: 18 }}>
              <p className="field-label" style={{ marginBottom: 8 }}>
                One-Click Airlines for {effectiveOrigin} → {arrivalAirport}
              </p>
              <div className="booking-link-grid">
                {airlines.map((a) => (
                  <a
                    key={a.id}
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`booking-link-card ${a.isAggregator ? 'aggregator' : ''}`}
                  >
                    <div>
                      <div className="booking-link-title">{a.name}</div>
                      <div className="booking-link-note">{a.note}</div>
                    </div>
                    <span className="booking-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="booked-flight-box">
              <div className="field-group">
                <label className="field-label" htmlFor="flight-details-input">
                  Airline, Flight # &amp; Arrival Time (optional)
                </label>
                <input
                  id="flight-details-input"
                  className="input"
                  value={household.flightDetails || ''}
                  onChange={(e) => setHousehold({ ...household, flightDetails: e.target.value })}
                  placeholder="e.g. Southwest WN 1420 landing at PHX at 1:30 PM"
                />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 10 }}>
                <p className="booked-handoff-note" style={{ margin: 0 }}>
                  ✓ Your rental car search is prefilled for <strong>{arrivalAirport}</strong>!
                </p>
                <button
                  type="button"
                  className="btn btn-sage btn-sm"
                  onClick={() => setActivePanel('cars')}
                >
                  Open Prefilled Car Rentals →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PANEL: RENTAL CARS / DRIVING */}
      {currentTab === 'cars' && (
        <div key="panel-cars" className="concierge-card anim-step-enter">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Getting to Tlaquepaque</p>
              <h3>
                {originType === 'out-of-state'
                  ? `Prefilled Rental Cars from ${arrivalAirport}`
                  : 'Driving & Optional Car Rentals'}
              </h3>
            </div>
            <span className="prefill-pill">
              {arrivalAirport} · {formatNiceDate(arrivalDate)} – {formatNiceDate(departureDate)}
            </span>
          </div>

          {originType === 'out-of-state' && (
            <div className="tag-row" style={{ marginTop: 0, marginBottom: 14 }}>
              {[
                ['need', 'Need a Rental Car'],
                ['booked', 'Rental Already Booked ✓'],
                ['shuttle', 'Carpool / Groome Shuttle'],
              ].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`diet-tag ${rentalCarStatus === val ? 'selected' : ''}`}
                  onClick={() => setHousehold({ ...household, rentalCarStatus: val })}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {rentalCarStatus === 'shuttle' ? (
            <p className="field-hint">
              <strong>Groome Transportation</strong> runs daily shared airport shuttles from Phoenix
              Sky Harbor (PHX) straight to Sedona. Once you arrive, Tlaquepaque is walkable from our
              nearby hotels!
            </p>
          ) : (
            <div className="rental-chip-grid">
              {rentalLinks.map((car) => (
                <a
                  key={car.id}
                  href={car.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rental-link-btn"
                >
                  <span>{car.name}</span>
                  <span className="rental-badge">{car.badge} ↗</span>
                </a>
              ))}
            </div>
          )}

          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={VENUE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Google Maps to Tlaquepaque ↗
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setActivePanel('hotels')}
            >
              Next: Pick a Hotel Near Tlaquepaque →
            </button>
          </div>
        </div>
      )}

      {/* PANEL: HOTELS NEAR TLAQUEPAQUE */}
      {currentTab === 'hotels' && (
        <div key="panel-hotels" className="concierge-card anim-step-enter">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Stay Steps From the Venue</p>
              <h3>Hotels Near Tlaquepaque</h3>
            </div>
            <span className="prefill-pill">Dates prefilled: {dateSummary}</span>
          </div>

          <div className="tag-row" style={{ marginTop: 0, marginBottom: 14 }}>
            {[
              ['all', 'All Nearby (6)'],
              ['walking', '2–4 min Walk'],
              ['value', 'Great Value'],
              ['luxury', 'Luxury Creekside'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`diet-tag ${hotelFilter === key ? 'selected' : ''}`}
                onClick={() => setHotelFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hotel-grid">
            {filteredHotels.map((hotel) => {
              const isSelected = household.lodging === hotel.shortName;
              const links = getHotelBookingLinks(hotel, {
                arrivalDate,
                departureDate,
                guests: pax,
              });
              return (
                <div key={hotel.id} className={`hotel-card ${isSelected ? 'selected' : ''}`}>
                  <div>
                    <div className="hotel-distance">
                      {hotel.distance} · {hotel.priceTier}
                    </div>
                    <h4 className="hotel-name">{hotel.shortName}</h4>
                    <p className="hotel-vibe" style={{ marginTop: 4 }}>{hotel.vibe}</p>
                  </div>
                  <div className="hotel-actions">
                    <button
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-sage' : 'btn-secondary'}`}
                      onClick={() => {
                        setHousehold({ ...household, lodging: hotel.shortName });
                        onNotify?.(`Selected ${hotel.shortName}`);
                      }}
                    >
                      {isSelected ? 'Selected ✓' : 'We’re Staying Here'}
                    </button>
                    <a
                      href={links.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hotel-ext-link"
                    >
                      Check Rates ↗
                    </a>
                    <a
                      href={links.expediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hotel-ext-link subtle"
                    >
                      Expedia ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="field-group" style={{ marginTop: 14 }}>
            <label className="field-label" htmlFor="rsvp-lodging">
              Selected Hotel / Airbnb / Local Stay
            </label>
            <input
              id="rsvp-lodging"
              className="input"
              value={household.lodging || ''}
              onChange={(e) => setHousehold({ ...household, lodging: e.target.value })}
              placeholder="Pick above or type your Airbnb / hotel name"
            />
          </div>
        </div>
      )}
    </div>
  );
}
