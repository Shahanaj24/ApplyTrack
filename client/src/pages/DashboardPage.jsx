import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ErrorMessage, EmptyState } from '../components/Feedback'
import Icon from '../components/Icon'
import LoadingState from '../components/LoadingState'
import StatusBadge from '../components/StatusBadge'
import { getErrorMessage } from '../services/api'
import * as applicationService from '../services/applicationService'
import { formatDate } from '../utils/dates'

const statCards = [
  { key: 'totalApplications', label: 'Total applications', icon: 'briefcase', color: 'blue' },
  { key: 'applied', label: 'Applied', icon: 'check', color: 'sky' },
  { key: 'interviewing', label: 'Interviewing', icon: 'calendar', color: 'violet' },
  { key: 'offers', label: 'Offers', icon: 'check', color: 'emerald' },
  { key: 'rejected', label: 'Rejected', icon: 'x', color: 'rose' },
]

const iconColors = {
  blue: 'bg-blue-50 text-blue-700',
  sky: 'bg-sky-50 text-sky-700',
  violet: 'bg-violet-50 text-violet-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  rose: 'bg-rose-50 text-rose-700',
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/30">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconColors[color]}`}>
          <Icon name={icon} size={19} />
        </span>
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
    </div>
  )
}

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    Promise.all([
      applicationService.getApplicationStats(),
      applicationService.getApplications(),
    ])
      .then(([stats, applications]) => {
        if (!active) return
        setData({
          stats,
          recent: applications.slice(0, 5),
        })
      })
      .catch((requestError) => {
        if (active) {
          setError(getErrorMessage(requestError, 'Could not load your dashboard.'))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  if (loading) return <LoadingState label="Loading your dashboard..." />

  if (error) {
    return (
      <div className="space-y-4">
        <ErrorMessage>{error}</ErrorMessage>
        <button
          className="button-secondary"
          type="button"
          onClick={() => {
            setLoading(true)
            setError('')
            setReloadKey((key) => key + 1)
          }}
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-700">Your overview</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Job search dashboard
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            A clear view of where each opportunity stands.
          </p>
        </div>
        <Link to="/applications/new" className="button-primary">
          <Icon name="plus" size={18} />
          Add application
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Application statistics">
        {statCards.map((card) => (
          <StatCard
            key={card.key}
            label={card.label}
            value={data?.stats?.[card.key] ?? 0}
            icon={card.icon}
            color={card.color}
          />
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/30">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-bold text-slate-900">Recent applications</h3>
            <p className="mt-1 text-xs text-slate-500">Your latest updates</p>
          </div>
          <Link className="text-sm font-semibold text-blue-700 hover:text-blue-800" to="/applications">
            View all
          </Link>
        </div>
        {data?.recent?.length ? (
          <div className="divide-y divide-slate-100">
            {data.recent.map((application) => (
              <Link
                className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                key={application._id}
                to={`/applications/${application._id}`}
              >
                <div>
                  <p className="font-semibold text-slate-900">{application.companyName}</p>
                  <p className="mt-0.5 text-sm text-slate-500">{application.jobTitle}</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="text-xs text-slate-500">{formatDate(application.appliedDate)}</span>
                  <StatusBadge status={application.status} />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            <EmptyState
              title="No applications yet"
              description="Add your first application to start tracking your job search."
              action={
                <Link to="/applications/new" className="button-primary">
                  <Icon name="plus" size={18} />
                  Add application
                </Link>
              }
            />
          </div>
        )}
      </section>
    </div>
  )
}
