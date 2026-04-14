import { z } from 'zod';

export const leaveQuerySchema = z.object({
  userId: z.string().uuid().optional(),
  satuan: z.string().trim().optional(),
});

export const createLeaveRequestSchema = z.object({
  jenis_izin: z.enum(['cuti', 'sakit', 'dinas_luar']),
  tanggal_mulai: z.string().datetime().or(z.string()).transform((value) => value.toString()),
  tanggal_selesai: z.string().datetime().or(z.string()).transform((value) => value.toString()),
  alasan: z.string().trim().min(1),
});

export const reviewLeaveRequestSchema = z.object({
  status: z.enum(['approved', 'rejected']),
});

export const leaveIdParamSchema = z.object({
  id: z.string().uuid(),
});
