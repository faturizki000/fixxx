import type { Battalion, ApiResponse } from '@karyo-os/types';
import { apiGet } from '../../api/client';

export async function fetchBattalions(): Promise<ApiResponse<{ battalions: Battalion[] }>> {
  return apiGet('/api/battalions');
}
