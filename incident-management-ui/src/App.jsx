
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import CustomerPortal from './CustomerPortal'
import AdminDashboard from './AdminDashboard'
import IncidentTracking from './IncidentTracking'
import Login from './Login'

import { AuthProvider, useAuth } from './AuthContext'

function ProtectedRoute({ children, allowedRole }) {
  const { token, role } = useAuth()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={role === 'ADMIN' ? '/admin' : '/'} replace />
  }

  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute allowedRole="CUSTOMER">
            <CustomerPortal />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/track"
        element={
          <ProtectedRoute allowedRole="CUSTOMER">
            <IncidentTracking />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
