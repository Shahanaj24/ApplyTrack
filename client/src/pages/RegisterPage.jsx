import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorMessage } from '../components/Feedback'
import useAuth from '../context/useAuth'
import { getErrorMessage } from '../services/api'
import * as authService from '../services/authService'

export default function RegisterPage() {
  const { saveSession } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '' })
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
      const session = await authService.register(values)
      saveSession(session)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to create your account.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Start your workspace"
      title="Create your account"
      description="A few details are all you need to get started."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <ErrorMessage>{error}</ErrorMessage>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Full name</span>
          <input
            className="form-input"
            type="text"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>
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
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            placeholder="Choose a password"
            required
          />
        </label>
        <button className="button-primary w-full justify-center py-3" type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link className="font-semibold text-blue-700 hover:text-blue-800" to="/login">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
