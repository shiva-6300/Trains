import React from 'react'

export default function TicketPage({ ticket, onNew }) {
  const { form, train, coach, searchParams, booking_id, seat_number, gst, total_amount, ticket_price } = ticket

  const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' }) : ''
  const bookedAt = new Date().toLocaleString('en-IN', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })

  return (
    <div className="ticket-container">
      <div className="ticket-success-banner">✅ Booking Confirmed! Your e-ticket is ready.</div>

      <div className="ticket">
        {/* TOP */}
        <div className="ticket-top">
          <div className="ticket-top-row">
            <div className="ticket-brand">
              <span className="ticket-brand-logo">🚂</span>
              <div>
                <div className="ticket-brand-name">IRCTC</div>
                <div className="ticket-brand-sub">Indian Railway Catering and Tourism Corporation</div>
              </div>
            </div>
            <div className="ticket-confirmed">✔ CONFIRMED</div>
          </div>
          <div className="ticket-route">
            <div style={{ textAlign:'center' }}>
              <div className="route-city">{searchParams.from.split(' ')[0].toUpperCase()}</div>
              <div className="route-meta">{searchParams.from}</div>
              <div className="route-meta" style={{ fontWeight:700, fontSize:16 }}>{train.departure}</div>
            </div>
            <div className="route-arrow">
              <div className="route-line" />
              <div className="route-train-name">{train.train_name}</div>
            </div>
            <div style={{ textAlign:'center' }}>
              <div className="route-city">{searchParams.to.split(' ')[0].toUpperCase()}</div>
              <div className="route-meta">{searchParams.to}</div>
              <div className="route-meta" style={{ fontWeight:700, fontSize:16 }}>{train.arrival}</div>
            </div>
          </div>
        </div>

        {/* PNR */}
        <div className="ticket-pnr-bar">
          <div>
            <div className="pnr-label">PNR / BOOKING ID</div>
            <div className="pnr-value">{booking_id}</div>
          </div>
          <div className="pnr-date">
            <span>Journey Date</span>
            {fmtDate(searchParams.date)}
          </div>
        </div>

        {/* SECTIONS */}
        <div className="ticket-body">
          <div className="ticket-sections">
            <div className="ticket-section">
              <div className="ticket-section-title">🧑 Passenger Info</div>
              {[
                ['Name',        form.name],
                ['Age / Gender',`${form.age} Yrs / ${form.gender}`],
                ['Mobile',      form.mobile],
                ['Email',       form.email],
              ].map(([l,v]) => (
                <div className="ticket-field" key={l}>
                  <span className="ticket-field-label">{l}</span>
                  <span className="ticket-field-value" style={{ fontSize: l==='Email' ? 12 : 14 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="ticket-section">
              <div className="ticket-section-title">🚂 Train Info</div>
              {[
                ['Train',       train.train_name],
                ['Train No.',   `#${train.train_number}`],
                ['Route',       `${searchParams.from} → ${searchParams.to}`],
                ['Dep / Arr',   `${train.departure} / ${train.arrival}`],
              ].map(([l,v]) => (
                <div className="ticket-field" key={l}>
                  <span className="ticket-field-label">{l}</span>
                  <span className="ticket-field-value" style={{ fontSize: 13 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="ticket-section">
              <div className="ticket-section-title">🎟️ Seat Details</div>
              <div className="seat-highlight">
                <div style={{ fontSize:12, color:'#6c757d', marginBottom:4 }}>Your Seat</div>
                <div className="seat-num">{seat_number}</div>
                <div className="seat-type">{coach.type} Class</div>
              </div>
              <div className="ticket-field" style={{ marginTop:8 }}>
                <span className="ticket-field-label">Status</span>
                <span className="ticket-field-value" style={{ color:'#28a745' }}>✅ CONFIRMED</span>
              </div>
            </div>

            <div className="ticket-section">
              <div className="ticket-section-title">📋 Booking Info</div>
              {[
                ['Booked On',   bookedAt],
                ['Class',       coach.type],
                ['Date',        fmtDate(searchParams.date)],
                ['Chart',       'Chart Prepared'],
              ].map(([l,v]) => (
                <div className="ticket-field" key={l}>
                  <span className="ticket-field-label">{l}</span>
                  <span className="ticket-field-value" style={{ fontSize:12 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FARE */}
          <div className="ticket-fare-section">
            <div className="fare-title">💰 Fare Breakdown</div>
            <div className="fare-grid">
              <div>
                <div className="fare-label">Base Fare</div>
                <div className="fare-value">₹{Number(ticket_price).toLocaleString('en-IN')}</div>
              </div>
              <div>
                <div className="fare-label">GST (5%)</div>
                <div className="fare-value">₹{Number(gst).toFixed(2)}</div>
              </div>
              <div>
                <div className="fare-label">Total Paid</div>
                <div className={`fare-value fare-total`}>₹{Number(total_amount).toLocaleString('en-IN', { minimumFractionDigits:2 })}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="ticket-footer-bar">
          Computer-generated ticket — no signature required &nbsp;•&nbsp;
          <strong>IRCTC Train Booking App by Shiva</strong> &nbsp;•&nbsp;
          Helpline: <strong>139</strong>
        </div>
      </div>

      <div className="ticket-actions">
        <button className="btn-primary" style={{ width:'auto' }} onClick={() => window.print()}>🖨️ Print Ticket</button>
        <button className="btn-secondary" onClick={onNew}>🔍 Book Another</button>
      </div>
    </div>
  )
}
