import { useEffect, useMemo, useState } from 'react'
import AuthContext from './authContext'
import * as authService from '../services/authService'
import { getErrorMessage } from '../services/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let active = true

    window.localStorage.removeItem('applytrack-token')

    const handleUnauthorized = () => {
      setUser(null)
      setSessionError('')
      setLoading(false)
    }
    window.addEventListener('applytrack:unauthorized', handleUnauthorized)

    authService
      .getCurrentUser()
      .then((authenticatedUser) => {
        if (active) {
          setUser(authenticatedUser)
          setSessionError('')
        }
      })
      .catch((error) => {
        if (!active) return

        if (error.response?.status === 401 || error.response?.status === 404) {
          setUser(null)
          return
        }

        setSessionError(
          getErrorMessage(error, 'Could not verify your session. Check your connection and try again.'),
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
      window.removeEventListener('applytrack:unauthorized', handleUnauthorized)
    }
  }, [retryCount])

  const value = useMemo(
    () => ({
      user,
      loading,
      sessionError,
      retrySession() {
        setSessionError('')
        setLoading(true)
        setRetryCount((count) => count + 1)
      },
      saveSession(session) {
        setUser(session.user)
      },
      async logout() {
        await authService.logout()
        setUser(null)
      },
    }),
    [user, loading, sessionError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
