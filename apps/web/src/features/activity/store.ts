import { create } from 'zustand';
import type { AuditEntry } from '@karyo-os/types';
import { fetchActivityLogs } from './api.js';

interface ActivityState {
  logs: AuditEntry[];
  loading: boolean;
  error: string | null;
  loadLogs: () => Promise<void>;
}

export const useActivityStore = create<ActivityState>((set) => ({
  logs: [],
  loading: false,
  error: null,
  loadLogs: async () => {
    set({ loading: true, error: null });
    const response = await fetchActivityLogs();
    if (response.error) {
      set({ error: response.message ?? 'Unable to load audit logs', loading: false });
      return;
    }
    set({ logs: response.data?.logs ?? [], loading: false });
  },
}));
