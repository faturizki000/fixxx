import { AnnouncementsRepository } from './announcements.repository.js';
import type { Announcement } from '@karyo-os/types';

export class AnnouncementsService {
  static async listAnnouncements(): Promise<Announcement[]> {
    return AnnouncementsRepository.listAnnouncements();
  }

  static async createAnnouncement(data: Omit<Announcement, 'id' | 'created_at' | 'creator'>): Promise<Announcement> {
    return AnnouncementsRepository.createAnnouncement(data);
  }

  static async deleteAnnouncement(id: string): Promise<void> {
    return AnnouncementsRepository.deleteAnnouncement(id);
  }

  static async updateAnnouncement(id: string, updates: Partial<Announcement>): Promise<Announcement> {
    return AnnouncementsRepository.updateAnnouncement(id, updates);
  }
}
