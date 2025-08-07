import { z } from 'zod';

export const emailSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  message: z.string().min(1, 'Message is required'),
});

export type EmailSchema = z.infer<typeof emailSchema>;
