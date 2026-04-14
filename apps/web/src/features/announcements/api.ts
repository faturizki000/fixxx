import type { Announcement, ApiResponse, Role } from '@karyo-os/types';
import { apiGet, apiPost, apiPatch, apiDelete } from '../../api/client';

export interface CreateAnnouncementRequest {
  judul: string;
  isi: string;
  target_role?: Role[];
  target_satuan?: string;
  is_pinned?: boolean;
}

export async function fetchAnnouncements(): Promise<ApiResponse<{ announcements: Announcement[] }>> {
  return apiGet('/api/announcements');
}

export async function createAnnouncement(
  payload: CreateAnnouncementRequest,
): Promise<ApiResponse<{ announcement: Announcement }>> {
  return apiPost('/api/announcements', payload);
}

export async function deleteAnnouncement(id: string): Promise<ApiResponse<{ message: string }>> {
  return apiDelete(`/api/announcements/${id}`);
}

export async function updateAnnouncement(
  id: string,
  payload: Partial<Pick<Announcement, 'is_pinned'>>,
): Promise<ApiResponse<{ announcement: Announcement }>> {
  return apiPatch(`/api/announcements/${id}`, payload);
}
