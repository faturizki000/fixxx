import { z } from 'zod';

export const usersQuerySchema = z.object({
  battalionId: z.string().uuid().optional(),
});
