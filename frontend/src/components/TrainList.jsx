import React from 'react'

const COACH_META = {
  'Sleeper': { cls: 'sleeper', icon: '🛏️', desc: 'Non-AC Sleeper' },
  '3AC':     { cls: 'ac3',     icon: '❄️',  desc: 'AC 3 Tier' },
  '2AC':     { cls: 'ac2',     icon: '❄️',  desc: 'AC 2 Tier' },
  '1AC':     { cls: 'ac1',     icon: '👑',  desc: 'AC First Class' },
}

function SeatStatus({ seats }) {
  if (seats === 0) return <div className="coach-seats seats-none">❌ Not Available</div>
  if (seats <= 5)  return <div className="coach-seats seats-low">⚠️ Only {seats} left!</div>
  return <div className="coach-seats seats-ok">✅ {seats} seats avail.</div>
}

export default function TrainList({ trains, searchParams, onSelect, onBack }) {
  const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' }) : ''

  return (
    <div className="trains-container">
      <div className="trains-header">
        <button className="btn-back" onClick={onBack}>← Modify Search</button>
        <div className="trains-header-info">
          <h2>🚂 {searchParams.from} → {searchParams.to}</h2>
          <p>📅 {fmtDate(searchParams.date)}</p>
        </div>
        <div className="trains-count">{trains.length} Train{trains.length !== 1 ? 's' : ''} Found</div>
      </div>

      {trains.length === 0 ? (
        <div className="no-trains">
          <div className="no-trains-icon">🚫</div>
          <h3>No Trains Found</h3>
          <p>No trains available for this route. Try a different route or date.</p>
          <br />
          <button className="btn-secondary" onClick={onBack}>← Try Another Search</button>
        </div>
      ) : trains.map(train => (
        <div key={train.train_number} className="train-card">
          <div className="train-card-header">
            <div className="train-name-block">
              <h3>{train.train_name}</h3>
              <span className="train-number-badge">🚂 #{train.train_number}</span>
            </div>
            <div className="train-timing">
              <div className="time-block">
                <div className="time-big">{train.departure}</div>
                <div className="time-label">{searchParams.from}</div>
              </div>
              <div className="duration-line">
                <div className="duration-text">Express</div>
                <div className="line-bar">
                  <div className="line-dot" />
                  <div className="line-mid" />
                  <div className="line-dot" />
                </div>
                <div className="duration-text">Daily</div>
              </div>
              <div className="time-block">
                <div className="time-big">{train.arrival}</div>
                <div className="time-label">{searchParams.to}</div>
              </div>
            </div>
          </div>

          <div className="coaches-grid">
            {Object.entries(train.coaches).map(([type, info]) => {
              const m = COACH_META[type] || { cls: 'sleeper', icon: '🚃', desc: type }
              return (
                <div key={type} className={`coach-cell ${m.cls}`}>
                  <div className="coach-label">{m.icon} {type}</div>
                  <div className="coach-desc">{m.desc}</div>
                  <div className="coach-price">₹{info.price.toLocaleString('en-IN')}</div>
                  <SeatStatus seats={info.seats} />
                  <button
                    className="btn-select"
                    disabled={info.seats === 0}
                    onClick={() => onSelect(train, { type, price: info.price })}
                  >
                    {info.seats === 0 ? 'Waitlist' : 'Select →'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
