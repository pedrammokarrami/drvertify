export interface User {
  id: number
  wallet_id: string
  email: string
  app_id: string
  is_active: boolean
  created_at: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

export interface LoginRequest {
  email: string
  password: string
  app_id?: string
}

export interface RegisterRequest {
  email: string
  password: string
  password_confirm: string
  app_id?: string
}

export interface BotChatRequest {
  message: string
  model?: string
  app_id?: string
}

export interface BotChatResponse {
  response: string
  model: string
  app_id: string
}

export interface Message {
  id: number
  room_id: string
  from_user_id: number
  to_user_id?: number
  body: string
  app_id: string
  created_at: string
}

export interface WebSocketMessage {
  type: 'message' | 'system' | 'error'
  id?: number
  room_id?: string
  from_user_id?: number
  body?: string
  message?: string
  created_at?: string
  app_id?: string
  user_id?: number
}
