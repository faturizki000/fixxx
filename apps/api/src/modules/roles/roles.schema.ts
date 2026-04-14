import { z } from 'zod';

export const roleFilterSchema = z.object({
  role: z.string().optional(),
});
