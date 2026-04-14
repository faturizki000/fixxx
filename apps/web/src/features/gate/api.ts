import type { GateLog } from '@karyo-os/types';
import type { ApiResponse } from '@karyo-os/types';
import { apiGet, apiPost } from '../../api/client';

export interface GateActionPayload {
  nrp?: string;
  userId?: string;
  type: 'IN' | 'OUT';
}

export async function checkIn(payload: GateActionPayload): Promise<ApiResponse<{ gateLog: GateLog }>> {
  return apiPost('/api/gate/check-in', payload);
}

export async function checkOut(payload: GateActionPayload): Promise<ApiResponse<{ gateLog: GateLog }>> {
  return apiPost('/api/gate/check-out', payload);
}

export async function getLogs(): Promise<ApiResponse<{ logs: GateLog[] }>> {
  return apiGet('/api/gate/logs');
}
