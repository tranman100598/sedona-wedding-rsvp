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

export function TravelConcierge({ household, setHousehold, attendingCount, wedding }) {
  const [hotelFilter, setHotelFilter] = useState('all'); // all | walking | luxury | value
  const [customOrigin, setCustomOrigin] = useState(
    household.departureAirport &&
      !ORIGIN_AIRPORTS.some((a) => a.code === household.departureAirport)
      ? household.departureAirport
      : ''
  );

  const arrivalDate = household.arrivalDate || wedding.weddingIsoStart || '2026-10-16';
  const departureDate = household.departureDate || wedding.weddingIsoEnd || '2026-10-18';
  const originType = household.travelOriginType || 'out-of-state';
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

  return (
    <div className="concierge-stack">
      {/* 1. ORIGIN + TRIP DATES */}
      <div className="concierge-card">
        <div className="concierge-card-head">
          <div>
            <p className="kicker">Step 1 · Your Trip</p>
            <h3>Where Are You Traveling From?</h3>
          </div>
          <span className="prefill-pill">Auto-prefilling: {dateSummary}</span>
        </div>

        <div className="origin-toggle-grid">
          <button
            id="origin-out-of-state"
            type="button"
            className={`origin-choice ${originType === 'out-of-state' ? 'selected' : ''}`}
            onClick={() =>
              setHousehold({
                ...household,
                travelOriginType: 'out-of-state',
                arrivalDate,
                departureDate,
              })
            }
          >
            <strong>Outside Arizona</strong>
            <span>Show prefilled flights, rental cars &amp; hotels near Tlaquepaque</span>
          </button>

          <button
            id="origin-in-state"
            type="button"
            className={`origin-choice ${originType === 'in-state' ? 'selected' : ''}`}
            onClick={() =>
              setHousehold({
                ...household,
                travelOriginType: 'in-state',
                arrivalDate,
                departureDate,
              })
            }
          >
            <strong>Already in Arizona</strong>
            <span>Skip flights — show driving directions &amp; hotels near Tlaquepaque</span>
          </button>
        </div>

        <div className="form-grid-2" style={{ marginTop: 14 }}>
          <div className="field-group">
            <label className="field-label" htmlFor="rsvp-arrival">
              Arrival / Check-in Date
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
              Departure / Check-out Date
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

      {/* 2. OUT-OF-STATE: FLIGHTS + PREFILLED AIRLINES */}
      {originType === 'out-of-state' && (
        <div className="concierge-card">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Step 2 · Flights</p>
              <h3>Flight Assistance &amp; One-Click Airline Search</h3>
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
              Already Booked Flights ✓
            </button>
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="departure-airport-select">
                Flying From (Departure Airport)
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
                <option value="__custom__">Other airport (enter 3-letter code)…</option>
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
                  placeholder="Enter 3-letter code (e.g. PHL, YVR)"
                />
              ) : null}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="arrival-airport-select">
                Flying Into (Arizona Airport)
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
                Available Airlines for {effectiveOrigin} → {arrivalAirport} ({dateSummary})
              </p>
              <p className="field-hint" style={{ marginBottom: 12 }}>
                Tap any airline below — your origin, destination, dates, and guest count are
                already prefilled.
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
                    <span className="booking-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="booked-flight-box">
              <div className="field-group">
                <label className="field-label" htmlFor="flight-details-input">
                  Airline, Flight # &amp; Arrival Time (optional — helps us coordinate welcomes)
                </label>
                <input
                  id="flight-details-input"
                  className="input"
                  value={household.flightDetails || ''}
                  onChange={(e) => setHousehold({ ...household, flightDetails: e.target.value })}
                  placeholder="e.g. Southwest WN 1420 landing at PHX at 1:30 PM"
                />
              </div>
              <p className="booked-handoff-note">
                ✓ Great — since you’re landing at <strong>{arrivalAirport}</strong> on{' '}
                <strong>{formatNiceDate(arrivalDate)}</strong>, we prefilled your car rental links
                below automatically.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 3. RENTAL CAR OR IN-STATE DRIVING */}
      {originType === 'out-of-state' ? (
        <div className="concierge-card">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Step 3 · Getting to Sedona</p>
              <h3>Prefilled Rental Cars from {arrivalAirport}</h3>
            </div>
            <span className="prefill-pill">
              Pickup: {arrivalAirport} · {formatNiceDate(arrivalDate)} – {formatNiceDate(departureDate)}
            </span>
          </div>

          <div className="tag-row" style={{ marginTop: 0, marginBottom: 14 }}>
            {[
              ['need', 'Need a Rental Car'],
              ['booked', 'Rental Already Booked ✓'],
              ['shuttle', 'Carpooling / Groome Shuttle'],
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

          {rentalCarStatus === 'need' && (
            <>
              <p className="field-hint" style={{ marginBottom: 12 }}>
                Every link below opens prefilled with pickup &amp; drop-off at{' '}
                <strong>
                  {arrivalAirport === 'FLG' ? 'Flagstaff Airport (FLG)' : 'Phoenix Sky Harbor (PHX)'}
                </strong>{' '}
                for <strong>{formatNiceDate(arrivalDate)} → {formatNiceDate(departureDate)}</strong>.
              </p>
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
            </>
          )}

          {rentalCarStatus === 'shuttle' && (
            <p className="field-hint">
              Tip: <strong>Groome Transportation</strong> runs daily shared airport shuttles from
              Phoenix Sky Harbor (PHX) directly to Sedona — we’ll also include shuttle times and
              carpool matching in our Sedona Companion App!
            </p>
          )}
        </div>
      ) : (
        <div className="concierge-card">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Step 2 · Driving to the Venue</p>
              <h3>Directions to Tlaquepaque Arts &amp; Shopping Village</h3>
            </div>
          </div>
          <p className="field-hint" style={{ marginBottom: 14 }}>
            <strong>{VENUE_INFO.name}</strong> · {VENUE_INFO.address}. About 2 hours north of
            Phoenix via I-17 &amp; SR-179, or 45 minutes south of Flagstaff via Oak Creek Canyon.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={VENUE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Open Directions in Google Maps ↗
            </a>
            <a
              href={rentalLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              Need a rental car anyway? Compare rates ↗
            </a>
          </div>
        </div>
      )}

      {/* 4. CURATED HOTELS NEAR TLAQUEPAQUE */}
      <div className="concierge-card">
        <div className="concierge-card-head">
          <div>
            <p className="kicker">
              Step {originType === 'out-of-state' ? '4' : '3'} · Stay Near Tlaquepaque
            </p>
            <h3>Recommended Hotels Near Our Venue</h3>
          </div>
          <span className="prefill-pill">Dates prefilled: {dateSummary}</span>
        </div>

        <p className="field-hint" style={{ marginBottom: 12 }}>
          Tap <strong>Check Rates</strong> to view live pricing prefilled with your exact dates &amp;
          party size, or tap <strong>We’re Staying Here</strong> to save your hotel to your RSVP.
        </p>

        <div className="tag-row" style={{ marginTop: 0, marginBottom: 14 }}>
          {[
            ['all', 'All Nearby (6)'],
            ['walking', 'Walking Distance (2–4 min)'],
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
              <div
                key={hotel.id}
                className={`hotel-card ${isSelected ? 'selected' : ''}`}
              >
                <div className="hotel-card-top">
                  <div>
                    <div className="hotel-distance">
                      {hotel.distance} · {hotel.priceTier}
                    </div>
                    <h4 className="hotel-name">{hotel.shortName}</h4>
                  </div>
                </div>
                <p className="hotel-vibe">{hotel.vibe}</p>
                <div className="hotel-actions">
                  <button
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-sage' : 'btn-secondary'}`}
                    onClick={() => setHousehold({ ...household, lodging: hotel.shortName })}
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

        <div className="field-group" style={{ marginTop: 16 }}>
          <label className="field-label" htmlFor="rsvp-lodging">
            Your Selected Hotel / Lodging (or enter Airbnb / Still Deciding)
          </label>
          <input
            id="rsvp-lodging"
            className="input"
            value={household.lodging || ''}
            onChange={(e) => setHousehold({ ...household, lodging: e.target.value })}
            placeholder="Pick a hotel above or type your Airbnb / hotel name"
          />
        </div>
      </div>
    </div>
  );
}
