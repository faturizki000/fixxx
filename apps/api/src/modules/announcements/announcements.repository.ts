import { supabase } from '../../config/supabase.js';
import type { Announcement } from '@karyo-os/types';

function normalizeAnnouncement(data: any): Announcement {
  const creatorValue = data?.creator;
  const creator = Array.isArray(creatorValue) ? creatorValue[0] : creatorValue;
  return {
    ...data,
    creator,
  };
}

export class AnnouncementsRepository {
  static async listAnnouncements(): Promise<Announcement[]> {
    const { data, error } = await supabase
      .from('announcements')
      .select(
        'id, judul, isi, target_role, target_satuan, created_by, is_pinned, created_at, creator:created_by(id,nama,nrp,role)',
      )
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Supabase error fetching announcements: ${error.message}`);
    }

    return (data as any[]).map(normalizeAnnouncement) ?? [];
  }

  static async createAnnouncement(payload: Omit<Announcement, 'id' | 'created_at' | 'creator'>): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .insert(payload)
      .select('id, judul, isi, target_role, target_satuan, created_by, is_pinned, created_at, creator:created_by(id,nama,nrp,role)')
      .single();

    if (error) {
      throw new Error(`Supabase error creating announcement: ${error.message}`);
    }

    return normalizeAnnouncement(data);
  }

  static async deleteAnnouncement(id: string): Promise<void> {
    const { error } = await supabase.from('announcements').delete().eq('id', id);
    if (error) {
      throw new Error(`Supabase error deleting announcement: ${error.message}`);
    }
  }

  static async updateAnnouncement(id: string, updates: Partial<Announcement>): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .update(updates)
      .eq('id', id)
      .select('id, judul, isi, target_role, target_satuan, created_by, is_pinned, created_at, creator:created_by(id,nama,nrp,role)')
      .single();

    if (error) {
      throw new Error(`Supabase error updating announcement: ${error.message}`);
    }

    return normalizeAnnouncement(data);
  }
}
