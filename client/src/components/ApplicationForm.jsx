import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ErrorMessage } from './Feedback'

const jobTypes = ['Remote', 'Hybrid', 'On-site']
const statuses = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected']

function Field({ label, name, value, onChange, type = 'text', required = false }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}{required && <span className="text-red-500"> *</span>}
      </span>
      <input
        className="form-input"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
      />
    </label>
  )
}

function SelectField({ label, name, value, options, onChange }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label} <span className="text-red-500">*</span>
      </span>
      <select
        className="form-input"
        name={name}
        value={value}
        onChange={onChange}
        required
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

export default function ApplicationForm({
  initialValues,
  onSubmit,
  saving,
  error,
  submitLabel,
}) {
  const [values, setValues] = useState(initialValues)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <ErrorMessage>{error}</ErrorMessage>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Company name"
          name="companyName"
          value={values.companyName}
          onChange={handleChange}
          required
        />
        <Field
          label="Job title"
          name="jobTitle"
          value={values.jobTitle}
          onChange={handleChange}
          required
        />
        <Field
          label="Location"
          name="location"
          value={values.location}
          onChange={handleChange}
          required
        />
        <SelectField
          label="Work arrangement"
          name="jobType"
          value={values.jobType}
          options={jobTypes}
          onChange={handleChange}
        />
        <SelectField
          label="Application status"
          name="status"
          value={values.status}
          options={statuses}
          onChange={handleChange}
        />
        <Field
          label="Applied date"
          name="appliedDate"
          type="date"
          value={values.appliedDate}
          onChange={handleChange}
          required
        />
        <Field
          label="Interview date"
          name="interviewDate"
          type="date"
          value={values.interviewDate}
          onChange={handleChange}
        />
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-slate-700">
          Description
        </span>
        <textarea
          className="form-input min-h-28 resize-y"
          name="description"
          value={values.description}
          onChange={handleChange}
          rows="4"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-slate-700">
          Notes
        </span>
        <textarea
          className="form-input min-h-28 resize-y"
          name="notes"
          value={values.notes}
          onChange={handleChange}
          rows="4"
        />
      </label>
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <Link
          className="button-secondary justify-center"
          to="/applications"
        >
          Cancel
        </Link>
        <button className="button-primary justify-center" type="submit" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
