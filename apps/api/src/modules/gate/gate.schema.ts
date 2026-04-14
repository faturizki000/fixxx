import { z } from 'zod';

export const checkInOutSchema = z.object({
  userId: z.string().uuid().optional(),
  nrp: z.string().trim().optional(),
  type: z.enum(['IN', 'OUT']),
});

export const gateLogsQuerySchema = z.object({
  userId: z.string().uuid().optional(),
  limit: z.coerce.number().int().positive().max(100).default(50),
});
