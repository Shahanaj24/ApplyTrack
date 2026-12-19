import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import LoadingState from './components/LoadingState'
import ProtectedRoute from './components/ProtectedRoute'
import SessionError from './components/SessionError'
import useAuth from './context/useAuth'
import ApplicationDetailsPage from './pages/ApplicationDetailsPage'
import ApplicationFormPage from './pages/ApplicationFormPage'
import ApplicationsPage from './pages/ApplicationsPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function GuestRoute() {
  const { user, loading, sessionError, retrySession } = useAuth()

  if (loading) return <LoadingState label="Checking your session..." />
  if (sessionError) {
    return <SessionError message={sessionError} onRetry={retrySession} />
  }
  if (user) return <Navigate to="/dashboard" replace />
  return <Outlet />
}

function EditApplicationRoute() {
  const { id } = useParams()
  return <ApplicationFormPage key={id} applicationId={id} />
}

export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/applications/new" element={<ApplicationFormPage key="new" />} />
          <Route path="/applications/:id/edit" element={<EditApplicationRoute />} />
          <Route path="/applications/:id" element={<ApplicationDetailsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
