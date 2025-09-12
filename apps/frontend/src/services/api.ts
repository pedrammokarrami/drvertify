import axios from 'axios'
import type { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  BotChatRequest, 
  BotChatResponse,
  User 
} from '../types'

const API_BASE = import.meta.env.VITE_API_BASE || '/api'
const DEFAULT_APP_ID = import.meta.env.VITE_DEFAULT_APP_ID || 'drvetify'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token and app_id
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  const appId = localStorage.getItem('app_id') || DEFAULT_APP_ID
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  
  if (appId) {
    config.headers['X-App-Id'] = appId
  }
  
  return config
})

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('user')
      localStorage.removeItem('app_id')
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data)
    return response.data
  },
  
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data)
    return response.data
  },
  
  getMe: async (): Promise<User> => {
    const response = await api.get('/auth/me')
    return response.data
  },
  
  logout: async (): Promise<void> => {
    await api.post('/auth/logout')
  }
}

export const botAPI = {
  chat: async (botId: string, data: BotChatRequest): Promise<BotChatResponse> => {
    const response = await api.post(`/bots/${botId}/chat`, data)
    return response.data
  }
}

export const healthAPI = {
  check: async (): Promise<{ status: string; app_name: string; app_env: string }> => {
    const response = await api.get('/health')
    return response.data
  },
  
  version: async (): Promise<{ version: string; app_name: string; app_env: string }> => {
    const response = await api.get('/version')
    return response.data
  }
}

export default api
