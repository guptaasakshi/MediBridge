// src/App.jsx

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'

import PatientProfile from './pages/PatientProfile'
import DoctorProfile from './pages/DoctorProfile'

import DoctorsList from './pages/DoctorsList'
import BookAppointment from './pages/BookAppointment'
import MyAppointments from './pages/MyAppointments'

import DoctorDashboard from './pages/DoctorDashboard'
import PatientDashboard from './pages/PatientDashboard'

import UploadReport from './pages/UploadReport'
import MedicalHistory from './pages/MedicalHistory'
import AiAnalyzer from './pages/AiAnalyzer'
import DoctorReports from './pages/DoctorReports'

import ProtectedRoute from './components/common/ProtectedRoute'
import DoctorProfileView from './pages/DoctorProfileView'
import NotificationsPage from './pages/NotificationsPage'

import Settings from './pages/Settings'
import HelpSupport from './pages/HelpSupport'
// =========================================================
// ADMIN
// =========================================================

function AdminDashboard() {

  return (
    <div className="p-6">
      Admin Dashboard
    </div>
  )
}

// =========================================================
// UNAUTHORIZED
// =========================================================

function Unauthorized() {

  return (
    <div className="p-6 text-red-600 font-semibold">
      Unauthorized Access
    </div>
  )
}

// =========================================================
// NOT FOUND
// =========================================================

function NotFound() {

  return (
    <div className="p-6">
      404 - Page not found
    </div>
  )
}

// =========================================================
// APP
// =========================================================

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================================================= */}
        {/* PUBLIC ROUTES */}
        {/* ================================================= */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />
        <Route path="/doctor-profile/:id" element={<DoctorProfileView />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<HelpSupport />} />
        {/* ================================================= */}
        {/* PATIENT ROUTES */}
        {/* ================================================= */}

        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute allowedRole="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/profile"
          element={
            <ProtectedRoute allowedRole="patient">
              <PatientProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/ai-analyzer"
          element={
            <ProtectedRoute allowedRole="patient">
              <AiAnalyzer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/upload"
          element={
            <ProtectedRoute allowedRole="patient">
              <UploadReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/history"
          element={
            <ProtectedRoute allowedRole="patient">
              <MedicalHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute allowedRole="patient">
              <DoctorsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-appointment"
          element={
            <ProtectedRoute allowedRole="patient">
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-appointments"
          element={
            <ProtectedRoute allowedRole="patient">
              <MyAppointments />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* DOCTOR ROUTES */}
        {/* ================================================= */}

        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/profile"
          element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/reports"
          element={
            <ProtectedRoute allowedRole="doctor">
              <DoctorReports />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* ADMIN ROUTES */}
        {/* ================================================= */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* FALLBACK */}
        {/* ================================================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  )
}