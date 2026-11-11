import { z } from 'zod';

export const REASONS = [
  'Freelance project',
  'Role / Opportunity',
  'Just saying hi',
] as const;

export type ContactField = 'name' | 'email' | 'reason' | 'message';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Record<ContactField, string>;
};

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Please enter a valid email').max(200),
  reason: z.enum(REASONS),
  message: z
    .string()
    .trim()
    .min(5, 'Write a few words so I know what this is about')
    .max(2000, 'Message is too long (max 2000 characters)'),
});
