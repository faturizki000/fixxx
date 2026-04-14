import { create } from 'zustand';
import type { AuthState } from './types.js';
import type { UserProfile } from '@karyo-os/types';
import { login, fetchSession, logout } from './api.js';

interface AuthActions {
  setUser: (user: UserProfile | null) => void;
  loadSession: () => Promise<void>;
  signIn: (nrp: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  user: null,
  loading: false,
  error: null,
  setUser: (user) => set({ user, error: null }),
  loadSession: async () => {
    set({ loading: true, error: null });
    const response = await fetchSession();
    if (response.error) {
      set({ user: null, error: response.message ?? 'Unable to validate session', loading: false });
      return;
    }
    set({ user: response.data?.user ?? null, loading: false });
  },
  signIn: async (nrp, password) => {
    set({ loading: true, error: null });
    const response = await login({ nrp, password });
    if (response.error) {
      set({ error: response.message ?? 'Login failed', loading: false });
      return;
    }
    set({ user: response.data?.user ?? null, loading: false });
  },
  signOut: async () => {
    const response = await logout();
    if (response.error) {
      set({ error: response.message ?? 'Logout failed' });
      return;
    }
    set({ user: null });
  },
}));
