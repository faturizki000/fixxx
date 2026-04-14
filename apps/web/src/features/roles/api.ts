import type { ApiResponse, RoleDefinition } from '@karyo-os/types';
import { apiGet } from '../../api/client';

export async function fetchRoles(): Promise<ApiResponse<{ roles: RoleDefinition[] }>> {
  return apiGet('/api/roles');
}
