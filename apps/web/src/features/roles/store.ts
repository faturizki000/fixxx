import { create } from 'zustand';
import type { RoleDefinition } from '@karyo-os/types';
import { fetchRoles } from './api.ts';

interface RolesState {
  roles: RoleDefinition[];
  loading: boolean;
  error: string | null;
  loadRoles: () => Promise<void>;
}

export const useRolesStore = create<RolesState>((set) => ({
  roles: [],
  loading: false,
  error: null,
  loadRoles: async () => {
    set({ loading: true, error: null });
    const response = await fetchRoles();
    if (response.error) {
      set({ error: response.message ?? 'Unable to load roles', loading: false });
      return;
    }
    set({ roles: response.data?.roles ?? [], loading: false });
  },
}));
