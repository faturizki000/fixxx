import { z } from 'zod';

export const taskQuerySchema = z.object({
  assignedTo: z.string().uuid().optional(),
  assignedBy: z.string().uuid().optional(),
  status: z.enum(['pending', 'in_progress', 'done', 'approved', 'rejected']).optional(),
  satuan: z.string().trim().optional(),
});

export const createTaskSchema = z.object({
  judul: z.string().trim().min(1),
  deskripsi: z.string().trim().optional(),
  assigned_to: z.string().uuid(),
  deadline: z.string().datetime().optional(),
  prioritas: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
  satuan: z.string().trim().optional(),
});

export const updateTaskStatusSchema = z.object({
  status: z.enum(['pending', 'in_progress', 'done', 'approved', 'rejected']),
});

export const taskIdParamSchema = z.object({
  id: z.string().uuid(),
});
