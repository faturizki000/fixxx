import { z } from 'zod';

export const battalionQuerySchema = z.object({
  search: z.string().trim().optional(),
});
