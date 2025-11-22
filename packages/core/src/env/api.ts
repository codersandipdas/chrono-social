import { z } from 'zod';

/**
 * Zod schema describing all backend environment variables.
 */
export const backendEnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  PORT: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : 3000))
    .pipe(z.number().int().min(1).max(65535)),

  // MONGO_URI: z.string().min(1, 'MONGO_URI is required'),

  // JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),

  // REDIS_URL: z.string().optional(),

  // META_APP_ID: z.string().optional(),
  // META_APP_SECRET: z.string().optional(),

  // STRIPE_SECRET_KEY: z.string().optional(),
  // STRIPE_WEBHOOK_SECRET: z.string().optional(),

  // R2_ACCESS_KEY_ID: z.string().optional(),
  // R2_SECRET_ACCESS_KEY: z.string().optional(),
  // R2_BUCKET_NAME: z.string().optional(),
});

export type BackendEnv = z.infer<typeof backendEnvSchema>;

/**
 * This function will be passed to Nest's ConfigModule.forRoot({ validate })
 * It will:
 *  - validate process.env
 *  - throw on invalid or missing required envs
 *  - return the typed config object
 */
export function validateBackendEnv(
  rawEnv: Record<string, unknown>
): BackendEnv {
  const result = backendEnvSchema.safeParse(rawEnv);

  if (!result.success) {
    console.error('❌ Invalid environment variables:', result.error.format());
    throw new Error('Invalid environment variables');
  }

  return result.data;
}
