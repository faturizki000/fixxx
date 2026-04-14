import { create } from 'zustand';
import type { GateState } from './types.js';
import { getLogs, checkIn, checkOut } from './api.js';

interface GateActions {
  setLoading: (value: boolean) => void;
  setLogs: (logs: GateState['logs']) => void;
  appendLog: (log: GateState['logs'][number]) => void;
  loadLogs: () => Promise<void>;
  checkIn: (nrp: string) => Promise<void>;
  checkOut: (nrp: string) => Promise<void>;
}

export const useGateStore = create<GateState & GateActions>((set) => ({
  logs: [],
  isLoading: false,
  error: null,
  setLoading: (value) => set({ isLoading: value }),
  setLogs: (logs) => set({ logs }),
  appendLog: (log) => set((state) => ({ logs: [log, ...state.logs] })),
  loadLogs: async () => {
    set({ isLoading: true, error: null });
    const response = await getLogs();
    if (response.error) {
      set({ error: response.message ?? 'Unable to fetch gate logs', isLoading: false });
      return;
    }
    set({ logs: response.data?.logs ?? [], isLoading: false });
  },
  checkIn: async (nrp) => {
    set({ isLoading: true, error: null });
    const response = await checkIn({ nrp, type: 'IN' });
    if (response.error) {
      set({ error: response.message ?? 'Check in failed', isLoading: false });
      return;
    }
    set((state) => ({ logs: [response.data!.gateLog, ...state.logs], isLoading: false }));
  },
  checkOut: async (nrp) => {
    set({ isLoading: true, error: null });
    const response = await checkOut({ nrp, type: 'OUT' });
    if (response.error) {
      set({ error: response.message ?? 'Check out failed', isLoading: false });
      return;
    }
    set((state) => ({ logs: [response.data!.gateLog, ...state.logs], isLoading: false }));
  },
}));
