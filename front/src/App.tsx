import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import RoomsPage from './pages/RoomsPage'
import OwnersPage from './pages/OwnersPage'
import PetsPage from './pages/PetsPage'
import RatesPage from './pages/RatesPage'
import AppointmentsPage from './pages/AppointmentsPage'
import VisitsPage from './pages/VisitsPage'
import VisitFormPage from './pages/VisitFormPage'
import OccupancyReportPage from './pages/OccupancyReportPage'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/rooms" replace />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/owners" element={<OwnersPage />} />
          <Route path="/pets" element={<PetsPage />} />
          <Route path="/rates" element={<RatesPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/visits" element={<VisitsPage />} />
          <Route path="/visits/new" element={<VisitFormPage />} />
          <Route path="/reports" element={<OccupancyReportPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
