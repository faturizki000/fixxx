import { z } from 'zod';

export const loginSchema = z.object({
  nrp: z.string().trim().min(4),
  password: z.string().min(8),
});
