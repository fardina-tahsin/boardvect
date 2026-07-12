import { create } from 'zustand';
import { apiRequest, ApiError } from '@/services/api';

interface AuthState {
  isAuthenticated: boolean;
  isInitialized: boolean;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isInitialized: false,
  email: null,

  initialize: () => {
    const token = localStorage.getItem('accessToken');
    const email = localStorage.getItem('userEmail');
    if (token) {
      set({ isAuthenticated: true, email, isInitialized: true });
    } else {
      set({ isInitialized: true });
    }
  },

  login: async (email, password) => {
    const data = await apiRequest<{ access: string; refresh: string }>(
      '/api/auth/login/',
      { method: 'POST', body: JSON.stringify({ username: email, password }) },
    );
    localStorage.setItem('accessToken', data.access);
    localStorage.setItem('refreshToken', data.refresh);
    localStorage.setItem('userEmail', email);
    set({ isAuthenticated: true, email });
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userEmail');
    set({ isAuthenticated: false, email: null });
  },
}));
