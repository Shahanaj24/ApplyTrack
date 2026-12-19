import axios from 'axios'

const baseURL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('applytrack:unauthorized'))
    }

    return Promise.reject(error)
  },
)

export const getErrorMessage = (error, fallback = 'Something went wrong.') =>
  error.response?.data?.message || fallback

export default api
