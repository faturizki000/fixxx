import type { UserProfile, ApiResponse } from '@karyo-os/types';
import { apiGet } from '../../api/client';

export async function fetchUsers(): Promise<ApiResponse<{ users: UserProfile[] }>> {
  return apiGet('/api/users');
}
