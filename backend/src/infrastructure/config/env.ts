import { z } from 'zod';
import dotenv from 'dotenv';

// Load .env file in non-production environments
if (process.env.NODE_ENV !== 'production') {
  dotenv.config();
}

/**
 * Zod schema for environment variable validation.
 * Fails fast at startup if required variables are missing or malformed.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  MONGO_URI: z.string().url('MONGO_URI must be a valid URI'),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:5173')
    .transform((val) => val.split(',')),
});

const _parsed = envSchema.safeParse(process.env);

if (!_parsed.success) {
  console.error('❌ Invalid environment variables:\n', _parsed.error.format());
  process.exit(1);
}

export const env = _parsed.data;
export type Env = z.infer<typeof envSchema>;
