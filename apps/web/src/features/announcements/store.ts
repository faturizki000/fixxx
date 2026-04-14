import { create } from 'zustand';
import type { Announcement, Role } from '@karyo-os/types';
import { createAnnouncement as createAnnouncementApi, deleteAnnouncement as deleteAnnouncementApi, fetchAnnouncements, updateAnnouncement } from './api.ts';

interface AnnouncementsState {
  announcements: Announcement[];
  loading: boolean;
  error: string | null;
  loadAnnouncements: () => Promise<void>;
  createAnnouncement: (payload: { judul: string; isi: string; target_role?: Role[]; target_satuan?: string; is_pinned?: boolean }) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  togglePin: (id: string, currentValue: boolean) => Promise<void>;
}

export const useAnnouncementsStore = create<AnnouncementsState>((set) => ({
  announcements: [],
  loading: false,
  error: null,
  loadAnnouncements: async () => {
    set({ loading: true, error: null });
    const response = await fetchAnnouncements();
    if (response.error) {
      set({ error: response.message ?? 'Unable to load announcements', loading: false });
      return;
    }
    set({ announcements: response.data?.announcements ?? [], loading: false });
  },
  createAnnouncement: async (payload) => {
    set({ loading: true, error: null });
    const response = await createAnnouncementApi(payload);
    if (response.error) {
      set({ error: response.message ?? 'Unable to create announcement', loading: false });
      return;
    }
    await useAnnouncementsStore.getState().loadAnnouncements();
    set({ loading: false });
  },
  deleteAnnouncement: async (id) => {
    set({ loading: true, error: null });
    const response = await deleteAnnouncementApi(id);
    if (response.error) {
      set({ error: response.message ?? 'Unable to delete announcement', loading: false });
      return;
    }
    await useAnnouncementsStore.getState().loadAnnouncements();
    set({ loading: false });
  },
  togglePin: async (id, currentValue) => {
    set({ loading: true, error: null });
    const response = await updateAnnouncement(id, { is_pinned: !currentValue });
    if (response.error) {
      set({ error: response.message ?? 'Unable to update announcement', loading: false });
      return;
    }
    await useAnnouncementsStore.getState().loadAnnouncements();
    set({ loading: false });
  },
}));
