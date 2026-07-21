import axios from 'axios'
import Cookies from 'js-cookie'
import { toast } from 'sonner'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

const client = axios.create({
  baseURL,
  timeout: 12000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Content-Type': 'application/json;charset=utf-8',
  },
  withCredentials: false,
})

// ---- Request interceptor: attach token ----
client.interceptors.request.use(
  (config) => {
    const token = Cookies.get('Token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// ---- Response interceptor: normalize + handle auth/server errors ----
let redirectingForAuth = false

client.interceptors.response.use(
  (response) => {
    const res = response.data
    // Backend pattern: { status, success, msg, data }
    if (res && typeof res === 'object' && 'status' in res) {
      // status 200 = always pass through (caller handles business logic
      // like requireOTP, success:false on purpose, etc.)
      if (res.status === 200 || res.success === true) {
        return res
      }

      if (String(res.status) === '401') {
        if (!redirectingForAuth) {
          redirectingForAuth = true
          Cookies.remove('Token')
          sessionStorage.clear()
          // Defer to next tick to avoid clashing with current render
          setTimeout(() => {
            window.location.assign('/login')
            redirectingForAuth = false
          }, 0)
        }
        return Promise.reject(new Error(res.msg || 'Unauthorized'))
      }

      if (String(res.status) === '500') {
        sessionStorage.setItem('errMsg', res.msg || 'Server error')
        setTimeout(() => window.location.assign('/error'), 0)
        return Promise.reject(new Error(res.msg || 'Server error'))
      }

      if (res.msg && res.msg !== '非法访问') {
        toast.error(res.msg)
      }
      return Promise.reject(new Error(res.msg || 'Request failed'))
    }
    return response
  },
  (error) => {
    if (error?.code === 'ECONNABORTED') {
      toast.error('Request timed out. Please check your connection.')
    } else if (error?.message === 'Network Error') {
      toast.error('Network error. Is the backend running?')
    } else if (error?.response?.status === 401) {
      Cookies.remove('Token')
      sessionStorage.clear()
      window.location.assign('/login')
    } else {
      toast.error(error?.message || 'Request failed')
    }
    return Promise.reject(error)
  },
)

/**
 * Convenience wrapper — most call sites just want the unpacked payload.
 * Use raw `client` when you need the full envelope (status/msg/data).
 */
export function request(config) {
  return client(config)
}

export default client
