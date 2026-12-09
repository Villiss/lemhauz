import "server-only"

import { z } from "zod"

// All server env in one validated place — a missing value fails at startup, not mid-request.
const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url(),
  RESEND_API_KEY: z.string().min(1),
  AUTH_EMAIL_FROM: z.string().min(1),
})

export const serverEnv = serverEnvSchema.parse(process.env)
