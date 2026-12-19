import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ApplicationActions from '../components/ApplicationActions'
import { EmptyState, ErrorMessage, SuccessMessage } from '../components/Feedback'
import Icon from '../components/Icon'
import LoadingState from '../components/LoadingState'
import StatusBadge from '../components/StatusBadge'
import { getErrorMessage } from '../services/api'
import * as applicationService from '../services/applicationService'
import { formatDate } from '../utils/dates'

const statuses = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected']

export default function ApplicationsPage() {
  const location = useLocation()
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [deletingId, setDeletingId] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(location.state?.successMessage || '')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    applicationService
      .getApplications()
      .then((data) => {
        if (active) setApplications(data)
      })
      .catch((requestError) => {
        if (active) {
          setLoadError(getErrorMessage(requestError, 'Could not load applications.'))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()

    return applications.filter((application) => {
      const matchesSearch =
        !query ||
        application.companyName.toLowerCase().includes(query) ||
        application.jobTitle.toLowerCase().includes(query)
      const matchesStatus =
        statusFilter === 'All statuses' || application.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [applications, search, statusFilter])

  const deleteApplication = async (application) => {
    if (!window.confirm(`Delete the application at ${application.companyName}?`)) return

    setDeletingId(application._id)
    setError('')
    setSuccess('')
    try {
      await applicationService.deleteApplication(application._id)
      setApplications((current) =>
        current.filter((item) => item._id !== application._id),
      )
      setSuccess('Application deleted successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not delete this application.'))
    } finally {
      setDeletingId('')
    }
  }

  if (loading) return <LoadingState label="Loading applications..." />

  if (loadError) {
    return (
      <div className="space-y-4">
        <ErrorMessage>{loadError}</ErrorMessage>
        <button
          className="button-secondary"
          type="button"
          onClick={() => {
            setLoading(true)
            setLoadError('')
            setReloadKey((key) => key + 1)
          }}
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-700">Your opportunities</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Applications
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Search, review, and update your job applications.
          </p>
        </div>
        <Link to="/applications/new" className="button-primary">
          <Icon name="plus" size={18} />
          Add application
        </Link>
      </div>

      <ErrorMessage>{error}</ErrorMessage>
      <SuccessMessage>{success}</SuccessMessage>

      {applications.length > 0 && (
        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/30 sm:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Search company or job title</span>
            <Icon
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              name="search"
              size={18}
            />
            <input
              className="form-input pl-10"
              type="search"
              placeholder="Search company or job title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label className="sm:w-52">
            <span className="sr-only">Filter by application status</span>
            <select
              className="form-input"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>All statuses</option>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </section>
      )}

      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Add an application when you find a role you want to keep track of."
          action={
            <Link to="/applications/new" className="button-primary">
              <Icon name="plus" size={18} />
              Add your first application
            </Link>
          }
        />
      ) : filteredApplications.length === 0 ? (
        <EmptyState
          title="No matching applications"
          description="Try a different search term or status filter."
        />
      ) : (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/30">
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <h3 className="font-bold text-slate-900">
              All applications <span className="ml-1 text-sm font-medium text-slate-400">({filteredApplications.length})</span>
            </h3>
          </div>
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-3">Company / role</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Applied</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredApplications.map((application) => (
                  <tr className="hover:bg-slate-50/70" key={application._id}>
                    <td className="px-6 py-4">
                      <Link
                        className="font-semibold text-slate-900 hover:text-blue-700"
                        to={`/applications/${application._id}`}
                      >
                        {application.companyName}
                      </Link>
                      <p className="mt-1 text-xs text-slate-500">{application.jobTitle}</p>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{application.location}</td>
                    <td className="px-4 py-4 text-slate-600">{formatDate(application.appliedDate)}</td>
                    <td className="px-4 py-4"><StatusBadge status={application.status} /></td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end">
                        <ApplicationActions
                          application={application}
                          onDelete={deleteApplication}
                          deleting={deletingId === application._id}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divide-y divide-slate-100 sm:hidden">
            {filteredApplications.map((application) => (
              <div className="space-y-3 p-4" key={application._id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      className="font-semibold text-slate-900 hover:text-blue-700"
                      to={`/applications/${application._id}`}
                    >
                      {application.companyName}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">{application.jobTitle}</p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{application.location}</span>
                  <span>{formatDate(application.appliedDate)}</span>
                </div>
                <div className="flex justify-end">
                  <ApplicationActions
                    application={application}
                    onDelete={deleteApplication}
                    deleting={deletingId === application._id}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
