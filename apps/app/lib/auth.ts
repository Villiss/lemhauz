import "server-only"

import { after } from "next/server"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"
import { magicLink } from "better-auth/plugins"
import { and, eq } from "drizzle-orm"
import { getDb, schema } from "@lemhauz/db"

import { serverEnv } from "./env"
import { sendMagicLinkEmail } from "./magic-link-email"

const db = getDb()
const magicLinkTtlSeconds = 10 * 60
const sessionTtlSeconds = 30 * 24 * 60 * 60

// Invite-only: people are added with `npm run db:invite`, never through sign-up.
async function isInvitedActiveUser(email: string) {
  const [invited] = await db
    .select({ id: schema.user.id })
    .from(schema.user)
    .where(and(eq(schema.user.email, email.toLowerCase()), eq(schema.user.isActive, true)))
    .limit(1)
  return Boolean(invited)
}

export const auth = betterAuth({
  secret: serverEnv.BETTER_AUTH_SECRET,
  baseURL: serverEnv.BETTER_AUTH_URL,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  session: { expiresIn: sessionTtlSeconds },
  // Stored in Postgres so the limit holds across every serverless instance.
  rateLimit: { enabled: true, storage: "database", modelName: "rateLimit" },
  user: {
    additionalFields: {
      role: { type: "string", input: false },
      isActive: { type: "boolean", input: false },
    },
  },
  plugins: [
    magicLink({
      expiresIn: magicLinkTtlSeconds,
      // Without this Better Auth would create an account on first click; we only allow invited people.
      disableSignUp: true,
      storeToken: "hashed",
      sendMagicLink: async ({ email, url }) => {
        // Better Auth sends to any address by default. Uninvited emails get nothing (and the same
        // UI response), so the form can't be used to spam people or probe who has access.
        if (!(await isInvitedActiveUser(email))) return
        // Local development: no real email needed, the link is printed to the dev server console.
        if (process.env.NODE_ENV !== "production") {
          console.info(`[magic-link] ${email} → ${url}`)
          return
        }
        // Sent after the response: invited and uninvited emails answer equally fast,
        // so response timing can't reveal who has access.
        after(() => sendMagicLinkEmail(email, url).catch((error) => console.error("Magic link email failed", error)))
      },
    }),
    // Must stay last: lets server actions set auth cookies.
    nextCookies(),
  ],
})

export type Session = typeof auth.$Infer.Session
