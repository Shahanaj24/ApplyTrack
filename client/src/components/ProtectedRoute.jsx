import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../context/useAuth'
import LoadingState from './LoadingState'
import SessionError from './SessionError'

export default function ProtectedRoute() {
  const { user, loading, sessionError, retrySession } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingState label="Checking your session..." />
  if (sessionError) {
    return <SessionError message={sessionError} onRetry={retrySession} />
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
