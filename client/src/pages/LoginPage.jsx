import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorMessage } from '../components/Feedback'
import useAuth from '../context/useAuth'
import { getErrorMessage } from '../services/api'
import * as authService from '../services/authService'

export default function LoginPage() {
  const { saveSession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const session = await authService.login(values)
      saveSession(session)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to sign in. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Sign in to ApplyTrack"
      description="Pick up where you left off and keep your job search moving."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <ErrorMessage>{error}</ErrorMessage>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Email address</span>
          <input
            className="form-input"
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Password</span>
          <input
            className="form-input"
            type="password"
            name="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </label>
        <button className="button-primary w-full justify-center py-3" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-600">
        New to ApplyTrack?{' '}
        <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
