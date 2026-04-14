import { create } from 'zustand';
import type { UserProfile } from '@karyo-os/types';
import { fetchUsers } from './api.js';

interface UsersState {
  users: UserProfile[];
  loading: boolean;
  error: string | null;
  loadUsers: () => Promise<void>;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  loading: false,
  error: null,
  loadUsers: async () => {
    set({ loading: true, error: null });
    const response = await fetchUsers();
    if (response.error) {
      set({ error: response.message ?? 'Cannot load users', loading: false });
      return;
    }
    set({ users: response.data?.users ?? [], loading: false });
  },
}));
