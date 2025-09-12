import api from './api';
import { appStore } from './store';

export interface User {
  id: number;
  wallet_id: string;
  email: string;
  app_id: string;
  is_active: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface MeResponse {
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  password_confirm: string;
}

export const authService = {
  async login(credentials: LoginRequest): Promise<{ access_token: string; user: User }> {
    const response = await api.post('/auth/login', credentials);
    const { access_token } = response.data;
    
    // Get user info
    const userResponse = await api.get('/auth/me');
    const user = userResponse.data.user;
    
    // Set session
    this.setSession(user, access_token);
    
    return { access_token, user };
  },

  async register(userData: RegisterRequest): Promise<{ access_token: string; user: User }> {
    const response = await api.post('/auth/register', userData);
    const { access_token } = response.data;
    
    // Get user info
    const userResponse = await api.get('/auth/me');
    const user = userResponse.data.user;
    
    // Set session
    this.setSession(user, access_token);
    
    return { access_token, user };
  },

  async refresh(): Promise<string> {
    const response = await api.post('/auth/refresh');
    const { access_token } = response.data;
    this.setToken(access_token);
    return access_token;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/auth/me');
    return response.data.user;
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Even if logout fails on server, clear local session
      console.warn('Logout request failed, clearing local session:', error);
    } finally {
      this.clearSession();
    }
  },

  setToken(token: string): void {
    appStore.setToken(token);
  },

  getToken(): string | null {
    return appStore.token;
  },

  setUser(user: User): void {
    appStore.setUser(user);
  },

  getUser(): User | null {
    return appStore.user;
  },

  setSession(user: User, token: string): void {
    appStore.setSession(user, token);
  },

  clearSession(): void {
    appStore.clearSession();
  },

  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getUser();
  }
};
