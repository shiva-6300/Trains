import React, { useState } from 'react'

const STATIONS = [
  'New Delhi','Mumbai Central','Chennai','Kolkata',
  'Bengaluru','Hyderabad','Ahmedabad','Pune',
  'Jaipur','Lucknow','Bhopal','Nagpur',
]

export default function SearchPage({ onSearch }) {
  const [from, setFrom]     = useState('')
  const [to, setTo]         = useState('')
  const [date, setDate]     = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const today = new Date().toISOString().split('T')[0]

  const handleSwap = () => { const t = from; setFrom(to); setTo(t) }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!from || !to || !date) { setError('Please fill in all fields.'); return }
    if (from === to)           { setError('Origin and destination cannot be the same.'); return }
    setError('')
    setLoading(true)
    try {
      const res  = await fetch(`/api/trains?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`)
      const data = await res.json()
      onSearch(data.trains || [], { from, to, date })
    } catch {
      setError('Cannot connect to server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="search-hero">
        <h2>🚂 Book Train Tickets</h2>
        <p>Search trains across India — Fast, Easy &amp; Secure</p>
      </div>

      <div className="search-card">
        <div className="search-card-title">🔍 Search Trains</div>
        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>🏙️ From Station</label>
              <select value={from} onChange={e => setFrom(e.target.value)} className="input">
                <option value="">— Select Origin —</option>
                {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button type="button" className="swap-btn" onClick={handleSwap} title="Swap">⇌</button>
            <div className="form-group">
              <label>🏙️ To Station</label>
              <select value={to} onChange={e => setTo(e.target.value)} className="input">
                <option value="">— Select Destination —</option>
                {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>📅 Journey Date</label>
              <input type="date" value={date} min={today} onChange={e => setDate(e.target.value)} className="input" />
            </div>
          </div>
          {error && <div className="error-msg">⚠️ {error}</div>}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? '🔄 Searching...' : '🔍 Search Trains'}
          </button>
        </form>
      </div>

      <div className="info-cards">
        {[
          { icon:'🎫', title:'Easy Booking',       desc:'Book tickets in under 2 minutes' },
          { icon:'💳', title:'Safe Payment',        desc:'100% secure payment gateway' },
          { icon:'📱', title:'Instant Ticket',      desc:'Get e-ticket on email instantly' },
          { icon:'🔄', title:'Easy Cancellation',   desc:'Hassle-free refund process' },
        ].map(c => (
          <div className="info-card" key={c.title}>
            <div className="info-card-icon">{c.icon}</div>
            <div className="info-card-title">{c.title}</div>
            <div className="info-card-desc">{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
