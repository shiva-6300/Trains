import React, { useState } from 'react'
import SearchPage from './components/SearchPage.jsx'
import TrainList from './components/TrainList.jsx'
import PassengerForm from './components/PassengerForm.jsx'
import TicketPage from './components/TicketPage.jsx'

export default function App() {
  const [page, setPage]               = useState('search')
  const [trains, setTrains]           = useState([])
  const [searchParams, setSearchParams] = useState({})
  const [selectedTrain, setSelectedTrain] = useState(null)
  const [selectedCoach, setSelectedCoach] = useState(null)
  const [ticket, setTicket]           = useState(null)

  const handleSearch = (results, params) => {
    setTrains(results); setSearchParams(params); setPage('trains')
  }
  const handleSelect = (train, coach) => {
    setSelectedTrain(train); setSelectedCoach(coach); setPage('passenger')
  }
  const handleBooked = (ticketData) => {
    setTicket(ticketData); setPage('ticket')
  }
  const handleNew = () => {
    setPage('search'); setTrains([]); setSelectedTrain(null)
    setSelectedCoach(null); setTicket(null)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-logo">🚂</span>
            <div>
              <div className="header-name">IRCTC</div>
              <div className="header-sub">Indian Railway Catering and Tourism Corporation</div>
            </div>
          </div>
          <h1 className="header-title">Welcome to IRCTC Train Booking App by Shiva</h1>
        </div>
        <div className="header-nav">
          <span className="nav-item active">Home</span>
          <span className="nav-item">My Bookings</span>
          <span className="nav-item">Help</span>
        </div>
      </header>

      <main className="main">
        {page === 'search'    && <SearchPage onSearch={handleSearch} />}
        {page === 'trains'    && <TrainList trains={trains} searchParams={searchParams} onSelect={handleSelect} onBack={() => setPage('search')} />}
        {page === 'passenger' && <PassengerForm train={selectedTrain} coach={selectedCoach} searchParams={searchParams} onBooked={handleBooked} onBack={() => setPage('trains')} />}
        {page === 'ticket'    && <TicketPage ticket={ticket} onNew={handleNew} />}
      </main>

      <footer className="footer">
        <div className="footer-brand">🚂 IRCTC Train Booking App by Shiva</div>
        <p>© 2025 All Rights Reserved. For help call 139.</p>
      </footer>
    </div>
  )
}
