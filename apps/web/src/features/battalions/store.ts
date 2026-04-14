import { create } from 'zustand';
import type { Battalion } from '@karyo-os/types';
import { fetchBattalions } from './api.ts';

interface BattalionsState {
  battalions: Battalion[];
  loading: boolean;
  error: string | null;
  loadBattalions: () => Promise<void>;
}

export const useBattalionsStore = create<BattalionsState>((set) => ({
  battalions: [],
  loading: false,
  error: null,
  loadBattalions: async () => {
    set({ loading: true, error: null });
    const response = await fetchBattalions();
    if (response.error) {
      set({ error: response.message ?? 'Unable to load battalions', loading: false });
      return;
    }
    set({ battalions: response.data?.battalions ?? [], loading: false });
  },
}));
