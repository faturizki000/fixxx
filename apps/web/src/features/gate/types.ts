import type { GateLog } from '@karyo-os/types';

export interface GateState {
  logs: GateLog[];
  isLoading: boolean;
  error: string | null;
}
