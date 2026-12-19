import mongoose from 'mongoose'
import JobApplication from '../models/JobApplication.js'

const jobTypes = ['Remote', 'Hybrid', 'On-site']
const statuses = ['Saved', 'Applied', 'Interviewing', 'Offer', 'Rejected']
const textFields = ['companyName', 'jobTitle', 'location', 'description', 'notes']
const allowedFields = [
  ...textFields,
  'jobType',
  'status',
  'appliedDate',
  'interviewDate',
]

const validateApplicationData = (body, isUpdate = false) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' }
  }

  const keys = Object.keys(body)

  if (keys.some((key) => !allowedFields.includes(key))) {
    const invalidField = keys.find((key) => !allowedFields.includes(key))
    return { error: `Field "${invalidField}" cannot be set.` }
  }

  if (isUpdate && keys.length === 0) {
    return { error: 'Provide at least one field to update.' }
  }

  const values = {}

  for (const field of textFields) {
    if (!(field in body)) continue

    if (typeof body[field] !== 'string') {
      return { error: `${field} must be a string.` }
    }

    values[field] = body[field].trim()

    if (['companyName', 'jobTitle', 'location'].includes(field) && !values[field]) {
      return { error: `${field} is required.` }
    }
  }

  if (!isUpdate) {
    for (const field of ['companyName', 'jobTitle', 'location']) {
      if (!values[field]) {
        return { error: `${field} is required.` }
      }
    }

    if (!body.jobType) {
      return { error: 'jobType is required.' }
    }
  }

  if ('jobType' in body) {
    if (!jobTypes.includes(body.jobType)) {
      return { error: `jobType must be one of: ${jobTypes.join(', ')}.` }
    }
    values.jobType = body.jobType
  }

  if ('status' in body) {
    if (!statuses.includes(body.status)) {
      return { error: `status must be one of: ${statuses.join(', ')}.` }
    }
    values.status = body.status
  }

  for (const field of ['appliedDate', 'interviewDate']) {
    if (!(field in body)) continue

    if (field === 'interviewDate' && (body[field] === null || body[field] === '')) {
      values.interviewDate = null
      continue
    }

    if (typeof body[field] !== 'string' || !body[field].trim()) {
      return { error: `${field} must be a valid date.` }
    }

    const date = new Date(body[field])
    if (Number.isNaN(date.getTime())) {
      return { error: `${field} must be a valid date.` }
    }
    values[field] = date
  }

  return { values }
}

const validateId = (id, response) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    response.status(400).json({ message: 'Application ID must be a valid ID.' })
    return false
  }

  return true
}

const handleDatabaseError = (error, response, next) => {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return response.status(400).json({ message: error.message })
  }
  return next(error)
}

export const createApplication = async (request, response, next) => {
  const { values, error } = validateApplicationData(request.body)

  if (error) {
    return response.status(400).json({ message: error })
  }

  try {
    const application = await JobApplication.create({
      ...values,
      user: request.user.id,
    })
    return response.status(201).json({ application })
  } catch (databaseError) {
    return handleDatabaseError(databaseError, response, next)
  }
}

export const getApplications = async (request, response, next) => {
  try {
    const applications = await JobApplication.find({ user: request.user.id }).sort({
      createdAt: -1,
    })
    return response.status(200).json({ applications })
  } catch (error) {
    return next(error)
  }
}

export const getApplication = async (request, response, next) => {
  if (!validateId(request.params.id, response)) return

  try {
    const application = await JobApplication.findOne({
      _id: request.params.id,
      user: request.user.id,
    })

    if (!application) {
      return response.status(404).json({ message: 'Application not found.' })
    }

    return response.status(200).json({ application })
  } catch (error) {
    return next(error)
  }
}

export const updateApplication = async (request, response, next) => {
  if (!validateId(request.params.id, response)) return

  const { values, error } = validateApplicationData(request.body, true)

  if (error) {
    return response.status(400).json({ message: error })
  }

  try {
    const application = await JobApplication.findOneAndUpdate(
      { _id: request.params.id, user: request.user.id },
      values,
      { new: true, runValidators: true },
    )

    if (!application) {
      return response.status(404).json({ message: 'Application not found.' })
    }

    return response.status(200).json({ application })
  } catch (databaseError) {
    return handleDatabaseError(databaseError, response, next)
  }
}

export const deleteApplication = async (request, response, next) => {
  if (!validateId(request.params.id, response)) return

  try {
    const application = await JobApplication.findOneAndDelete({
      _id: request.params.id,
      user: request.user.id,
    })

    if (!application) {
      return response.status(404).json({ message: 'Application not found.' })
    }

    return response
      .status(200)
      .json({ message: 'Application deleted successfully.' })
  } catch (error) {
    return next(error)
  }
}

export const getApplicationStats = async (request, response, next) => {
  try {
    const userFilter = { user: request.user.id }
    const [totalApplications, applied, interviewing, offers, rejected] =
      await Promise.all([
        JobApplication.countDocuments(userFilter),
        JobApplication.countDocuments({ ...userFilter, status: 'Applied' }),
        JobApplication.countDocuments({ ...userFilter, status: 'Interviewing' }),
        JobApplication.countDocuments({ ...userFilter, status: 'Offer' }),
        JobApplication.countDocuments({ ...userFilter, status: 'Rejected' }),
      ])

    return response.status(200).json({
      totalApplications,
      applied,
      interviewing,
      offers,
      rejected,
    })
  } catch (error) {
    return next(error)
  }
}
