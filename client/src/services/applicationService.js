import api from './api'

export async function getApplications() {
  const { data } = await api.get('/applications')
  return data.applications
}

export async function getApplication(id) {
  const { data } = await api.get(`/applications/${id}`)
  return data.application
}

export async function getApplicationStats() {
  const { data } = await api.get('/applications/stats')
  return data
}

export async function createApplication(application) {
  const { data } = await api.post('/applications', application)
  return data.application
}

export async function updateApplication(id, application) {
  const { data } = await api.put(`/applications/${id}`, application)
  return data.application
}

export async function deleteApplication(id) {
  const { data } = await api.delete(`/applications/${id}`)
  return data
}
