import type { ApiResponse } from '@karyo-os/types';
import type { AuditEntry } from '@karyo-os/types';
import { apiGet } from '../../api/client';

export async function fetchActivityLogs(): Promise<ApiResponse<{ logs: AuditEntry[] }>> {
  return apiGet('/api/activity?limit=100');
}
