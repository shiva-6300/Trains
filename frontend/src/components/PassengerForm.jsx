import React, { useState } from 'react'

export default function PassengerForm({ train, coach, searchParams, onBooked, onBack }) {
  const [form, setForm]     = useState({ name:'', age:'', gender:'', mobile:'', email:'' })
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const gst   = +(coach.price * 0.05).toFixed(2)
  const total  = +(coach.price + gst).toFixed(2)
  const set    = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    if (!form.name.trim())  return 'Passenger name is required.'
    if (!form.age || form.age < 1 || form.age > 120) return 'Enter a valid age (1–120).'
    if (!form.gender)       return 'Please select gender.'
    if (!/^\d{10}$/.test(form.mobile)) return 'Enter a valid 10-digit mobile number.'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email address.'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/book-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passenger_name: form.name.trim(),
          age:            parseInt(form.age),
          gender:         form.gender,
          mobile:         form.mobile,
          email:          form.email.trim(),
          train_number:   train.train_number,
          train_name:     train.train_name,
          from_station:   searchParams.from,
          to_station:     searchParams.to,
          journey_date:   searchParams.date,
          coach_type:     coach.type,
          ticket_price:   coach.price,
        }),
      })
      if (!res.ok) throw new Error('Booking failed')
      const data = await res.json()
      onBooked({ ...data, form, train, coach, searchParams, ticket_price: coach.price })
    } catch {
      setError('Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' }) : ''

  return (
    <div className="passenger-container">
      <button className="btn-back" onClick={onBack}>← Back to Trains</button>
      <div className="passenger-layout">

        <div className="passenger-form-card">
          <div className="section-title">🧑 Passenger Details</div>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Full Name *</label>
                <input type="text" value={form.name} onChange={e => set('name', e.target.value)} className="input" placeholder="As on government ID" required />
              </div>
              <div className="form-group">
                <label>Age *</label>
                <input type="number" value={form.age} onChange={e => set('age', e.target.value)} className="input" placeholder="Age" min="1" max="120" required />
              </div>
              <div className="form-group">
                <label>Gender *</label>
                <select value={form.gender} onChange={e => set('gender', e.target.value)} className="input" required>
                  <option value="">— Select —</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Transgender">Transgender</option>
                </select>
              </div>
              <div className="form-group">
                <label>Mobile Number *</label>
                <input type="tel" value={form.mobile} onChange={e => set('mobile', e.target.value)} className="input" placeholder="10-digit mobile" maxLength="10" required />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className="input" placeholder="Ticket sent here" required />
              </div>
            </div>
            {error && <div className="error-msg">⚠️ {error}</div>}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '⏳ Processing...' : '✅ Confirm & Book Ticket'}
            </button>
          </form>
        </div>

        <div className="summary-card">
          <div className="section-title">🎟️ Booking Summary</div>
          {[
            ['Train',     train.train_name],
            ['Number',    `#${train.train_number}`],
            ['From',      searchParams.from],
            ['To',        searchParams.to],
            ['Departure', train.departure],
            ['Date',      fmtDate(searchParams.date)],
          ].map(([k,v]) => (
            <div className="summary-item" key={k}><span>{k}</span><strong>{v}</strong></div>
          ))}
          <div className="summary-item">
            <span>Coach</span>
            <strong><span className="coach-badge">{coach.type}</span></strong>
          </div>
          <hr className="summary-divider" />
          <div className="summary-item"><span>Base Fare</span><strong>₹{coach.price.toLocaleString('en-IN')}</strong></div>
          <div className="summary-item"><span>GST (5%)</span><strong>₹{gst.toFixed(2)}</strong></div>
          <div className="summary-total">
            <span>Total Payable</span>
            <strong>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
          </div>
          <div className="security-note">🔒 Your payment is secured by 256-bit SSL encryption.</div>
        </div>
      </div>
    </div>
  )
}
