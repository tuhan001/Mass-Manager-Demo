import { z } from 'zod';

const email = z.string().email().toLowerCase();
const password = z.string().min(8, 'Password must be at least 8 characters');

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email,
    phone: z.string().min(8).max(20),
    password,
    mess: z.string().optional(),
    address: z.string().optional(),
    district: z.string().optional()
  }),
  query: z.object({}).passthrough(),
  params: z.object({}).passthrough()
});

export const loginSchema = z.object({
  body: z.object({
    email,
    password: z.string().min(1)
  }),
  query: z.object({}).passthrough(),
  params: z.object({}).passthrough()
});

export const refreshSchema = z.object({
  body: z
    .object({
      refreshToken: z.string().optional()
    })
    .passthrough(),
  query: z.object({}).passthrough(),
  params: z.object({}).passthrough()
});
