import { z } from 'zod';

export const messageQuerySchema = z.object({
  type: z.enum(['inbox', 'sent']).default('inbox'),
});

export const sendMessageSchema = z.object({
  to_user: z.string().uuid(),
  isi: z.string().trim().min(1),
});

export const messageIdParamSchema = z.object({
  id: z.string().uuid(),
});
