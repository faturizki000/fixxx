import { useEffect } from 'react';
import { useAnnouncementsStore } from './store.ts';

export function useAnnouncements() {
  const { announcements, loading, error, loadAnnouncements, createAnnouncement, deleteAnnouncement, togglePin } = useAnnouncementsStore();

  useEffect(() => {
    void loadAnnouncements();
  }, [loadAnnouncements]);

  return {
    announcements,
    loading,
    error,
    createAnnouncement,
    deleteAnnouncement,
    togglePin,
  };
}
