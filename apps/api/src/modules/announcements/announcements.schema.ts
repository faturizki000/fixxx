import { z } from 'zod';

const roleEnum = z.enum(['admin', 'guard', 'komandan', 'prajurit', 'user']);

export const createAnnouncementSchema = z.object({
  judul: z.string().trim().min(1),
  isi: z.string().trim().min(1),
  target_role: z.array(roleEnum).optional(),
  target_satuan: z.string().trim().optional(),
  is_pinned: z.boolean().optional(),
});

export const updateAnnouncementSchema = z.object({
  is_pinned: z.boolean().optional(),
});

export const announcementIdSchema = z.object({
  id: z.string().uuid(),
});
