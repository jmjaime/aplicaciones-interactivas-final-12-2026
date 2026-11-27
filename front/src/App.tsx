import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import RoomsPage from './pages/RoomsPage'
import OwnersPage from './pages/OwnersPage'
import PetsPage from './pages/PetsPage'
import SchedulesPage from './pages/SchedulesPage'
import AppointmentsPage from './pages/AppointmentsPage'
import WalkInFormPage from './pages/WalkInFormPage'
import DailyReportPage from './pages/DailyReportPage'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/appointments" replace />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/owners" element={<OwnersPage />} />
          <Route path="/pets" element={<PetsPage />} />
          <Route path="/schedules" element={<SchedulesPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/walk-ins/new" element={<WalkInFormPage />} />
          <Route path="/reports" element={<DailyReportPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
