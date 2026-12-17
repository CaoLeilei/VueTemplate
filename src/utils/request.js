import axios from 'axios'

const TOKEN_KEY = 'vue-template-token'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000
})

request.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = window.localStorage.getItem(TOKEN_KEY) || window.sessionStorage.getItem(TOKEN_KEY)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

function resolveErrorMessage(error) {
  const data = error.response?.data

  if (typeof data === 'string') return data
  return data?.message || data?.error || error.message || '请求失败，请稍后再试'
}

request.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(new Error(resolveErrorMessage(error)))
)

export default request
