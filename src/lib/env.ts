import { z } from 'zod';

/**
 * Validates and types the app's VITE_-prefixed environment variables in
 * one place so a missing/malformed value fails fast and loudly at
 * startup instead of surfacing as an obscure `undefined` deep in the UI.
 * Extend this schema (and .env.example) together whenever a new engine
 * needs its own env-driven configuration.
 */
const envSchema = z.object({
  VITE_APP_NAME: z.string().min(1),
  VITE_APP_SHORT_NAME: z.string().min(1),
  VITE_APP_ORG: z.string().min(1),
  VITE_CLOUD_PROVIDER: z.string().min(1).default('none'),
});

function loadEnv() {
  const parsed = envSchema.safeParse(import.meta.env);

  if (!parsed.success) {
    // Fails fast in every environment (dev, CI, prod build) rather than
    // limping along with undefined config values.
    throw new Error(
      `Invalid environment configuration: ${parsed.error.issues
        .map((issue) => `${issue.path.join('.')} — ${issue.message}`)
        .join('; ')}`,
    );
  }

  return parsed.data;
}

export const env = loadEnv();

export const isProduction = import.meta.env.PROD;
export const isDevelopment = import.meta.env.DEV;
