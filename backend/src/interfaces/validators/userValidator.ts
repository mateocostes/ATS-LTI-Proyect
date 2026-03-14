import { z } from 'zod';

/**
 * Zod schemas for User request payloads.
 * Used by controllers to validate incoming data at the interface boundary.
 */

export const createUserSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'name is required' })
      .min(2, 'name must be at least 2 characters')
      .max(120, 'name must be at most 120 characters')
      .trim(),
    email: z
      .string({ required_error: 'email is required' })
      .email('email must be a valid email address')
      .toLowerCase(),
  }),
});

export type CreateUserBody = z.infer<typeof createUserSchema>['body'];
