import { User } from './auth';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
}

class AppStore {
  private state: AppState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    token: null,
  };

  private listeners: Array<(state: AppState) => void> = [];

  constructor() {
    // Initialize from localStorage on app start
    this.initializeFromStorage();
  }

  private initializeFromStorage(): void {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.state = {
          user,
          isAuthenticated: true,
          isLoading: false,
          token,
        };
      } catch (error) {
        console.error('Failed to parse user from localStorage:', error);
        this.clearSession();
      }
    }
  }

  getState(): AppState {
    return { ...this.state };
  }

  get user(): User | null {
    return this.state.user;
  }

  get token(): string | null {
    return this.state.token;
  }

  get isAuthenticated(): boolean {
    return this.state.isAuthenticated;
  }

  setState(newState: Partial<AppState>): void {
    this.state = { ...this.state, ...newState };
    this.notifyListeners();
  }

  setUser(user: User | null): void {
    this.setState({
      user,
      isAuthenticated: !!user,
    });
  }

  setToken(token: string | null): void {
    this.setState({ token });
  }

  setLoading(isLoading: boolean): void {
    this.setState({ isLoading });
  }

  setSession(user: User, token: string): void {
    this.setState({
      user,
      token,
      isAuthenticated: true,
    });
  }

  clearSession(): void {
    this.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }

  subscribe(listener: (state: AppState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.state));
  }
}

export const appStore = new AppStore();
