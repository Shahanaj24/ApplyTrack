import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../components/Feedback'
import Icon from '../components/Icon'
import LoadingState from '../components/LoadingState'
import StatusBadge from '../components/StatusBadge'
import { getErrorMessage } from '../services/api'
import * as applicationService from '../services/applicationService'
import { formatDate } from '../utils/dates'

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
      <dd className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-slate-800">
        {children || '—'}
      </dd>
    </div>
  )
}

export default function ApplicationDetailsPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    applicationService
      .getApplication(id)
      .then(setApplication)
      .catch((requestError) => {
        setError(getErrorMessage(requestError, 'Could not load this application.'))
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm(`Delete the application at ${application.companyName}?`)) return

    setDeleting(true)
    setError('')
    try {
      await applicationService.deleteApplication(id)
      navigate('/applications', {
        replace: true,
        state: { successMessage: 'Application deleted successfully.' },
      })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not delete this application.'))
      setDeleting(false)
    }
  }

  if (loading) return <LoadingState label="Loading application..." />

  if (!application) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <ErrorMessage>{error || 'Application not found.'}</ErrorMessage>
        <Link className="button-secondary" to="/applications">Back to applications</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700"
        to="/applications"
      >
        <Icon className="rotate-180" name="chevron" size={17} />
        Back to applications
      </Link>
      <ErrorMessage>{error}</ErrorMessage>
      <SuccessMessage>{location.state?.successMessage}</SuccessMessage>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/30">
        <div className="flex flex-col gap-5 border-b border-slate-100 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
          <div>
            <div className="mb-3"><StatusBadge status={application.status} /></div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {application.jobTitle}
            </h2>
            <p className="mt-1.5 text-base font-medium text-slate-500">
              {application.companyName}
            </p>
          </div>
          <div className="flex gap-2">
            <Link className="button-secondary" to={`/applications/${id}/edit`}>
              <Icon name="edit" size={17} />
              Edit
            </Link>
            <button
              className="button-danger"
              type="button"
              onClick={handleDelete}
              disabled={deleting}
            >
              <Icon name="trash" size={17} />
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-7 p-5 sm:grid-cols-2 sm:p-7">
          <Detail label="Location">{application.location}</Detail>
          <Detail label="Work arrangement">{application.jobType}</Detail>
          <Detail label="Applied date">{formatDate(application.appliedDate)}</Detail>
          <Detail label="Interview date">{formatDate(application.interviewDate)}</Detail>
          <div className="sm:col-span-2">
            <Detail label="Description">{application.description}</Detail>
          </div>
          <div className="sm:col-span-2">
            <Detail label="Notes">{application.notes}</Detail>
          </div>
          <Detail label="Created">{formatDate(application.createdAt)}</Detail>
          <Detail label="Last updated">{formatDate(application.updatedAt)}</Detail>
        </dl>
      </section>
    </div>
  )
}
