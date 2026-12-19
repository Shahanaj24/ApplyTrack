import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ApplicationForm from '../components/ApplicationForm'
import { ErrorMessage } from '../components/Feedback'
import Icon from '../components/Icon'
import LoadingState from '../components/LoadingState'
import { getErrorMessage } from '../services/api'
import * as applicationService from '../services/applicationService'
import { dateInputToIso, toDateInputValue } from '../utils/dates'

function createEmptyApplication() {
  return {
    companyName: '',
    jobTitle: '',
    location: '',
    jobType: 'Remote',
    status: 'Saved',
    appliedDate: toDateInputValue(new Date()),
    interviewDate: '',
    description: '',
    notes: '',
  }
}

export default function ApplicationFormPage({ applicationId }) {
  const { id: routeId } = useParams()
  const id = applicationId ?? routeId
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [initialValues, setInitialValues] = useState(() =>
    editing ? null : createEmptyApplication(),
  )
  const [loading, setLoading] = useState(() => editing)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!editing) return

    applicationService
      .getApplication(id)
      .then((application) => {
        setInitialValues({
          companyName: application.companyName || '',
          jobTitle: application.jobTitle || '',
          location: application.location || '',
          jobType: application.jobType || 'Remote',
          status: application.status || 'Saved',
          appliedDate: toDateInputValue(application.appliedDate),
          interviewDate: toDateInputValue(application.interviewDate),
          description: application.description || '',
          notes: application.notes || '',
        })
      })
      .catch((requestError) => {
        setError(getErrorMessage(requestError, 'Could not load this application.'))
      })
      .finally(() => setLoading(false))
  }, [editing, id])

  const saveApplication = async (values) => {
    setSaving(true)
    setError('')

    const payload = {
      ...values,
      appliedDate: dateInputToIso(values.appliedDate),
      interviewDate: dateInputToIso(values.interviewDate),
    }

    try {
      const application = editing
        ? await applicationService.updateApplication(id, payload)
        : await applicationService.createApplication(payload)
      navigate(`/applications/${application._id}`, {
        replace: true,
        state: {
          successMessage: editing
            ? 'Application updated successfully.'
            : 'Application created successfully.',
        },
      })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not save this application.'))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingState label="Loading application form..." />

  if (!initialValues) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <ErrorMessage>{error || 'Application not found.'}</ErrorMessage>
        <Link className="button-secondary" to="/applications">Back to applications</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700"
        to="/applications"
      >
        <Icon className="rotate-180" name="chevron" size={17} />
        Back to applications
      </Link>
      <div>
        <p className="text-sm font-semibold text-blue-700">
          {editing ? 'Update your records' : 'Save a new opportunity'}
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {editing ? 'Edit application' : 'Add application'}
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Keep the details together so you can focus on the next step.
        </p>
      </div>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/30 sm:p-7">
        <ApplicationForm
          initialValues={initialValues}
          onSubmit={saveApplication}
          saving={saving}
          error={error}
          submitLabel={editing ? 'Save changes' : 'Create application'}
        />
      </section>
    </div>
  )
}
