import { z } from 'zod';

export const attendanceQuerySchema = z.object({
  userId: z.string().uuid().optional(),
  limit: z.coerce.number().int().positive().max(100).default(30),
});

export const checkAttendanceSchema = z.object({
  userId: z.string().uuid().optional(),
});
