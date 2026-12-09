/**
 * Grants access to the internal app: creates (or reactivates) users who may sign in by magic link.
 * Usage: npm run db:invite -- --role admin anna@lemhauz.sk peter@lemhauz.sk
 */
import { randomUUID } from "node:crypto"
import { config } from "dotenv"
import { sql } from "drizzle-orm"

import { getDb } from "../src/client"
import { userRoles, type UserRole } from "../src/enums"
import { user } from "../src/schema"

config({ path: "../../apps/app/.env.local" })

function parseArgs(argv: string[]): { role: UserRole; emails: string[] } {
  const roleIndex = argv.indexOf("--role")
  const role = (roleIndex >= 0 ? argv[roleIndex + 1] : "member") as UserRole
  if (!userRoles.includes(role)) throw new Error(`Unknown role "${role}". Use one of: ${userRoles.join(", ")}`)

  const roleValueIndex = roleIndex >= 0 ? roleIndex + 1 : -1
  const emails = argv
    .filter((arg, index) => !arg.startsWith("--") && index !== roleValueIndex)
    .map((email) => email.trim().toLowerCase())
  if (emails.length === 0) throw new Error("Pass at least one email.")
  for (const email of emails) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error(`Invalid email: ${email}`)
  }
  return { role, emails }
}

async function invite() {
  const { role, emails } = parseArgs(process.argv.slice(2))
  const db = getDb()

  for (const email of emails) {
    await db
      .insert(user)
      .values({ id: randomUUID(), email, name: email.split("@")[0], role })
      .onConflictDoUpdate({ target: user.email, set: { role, isActive: true, updatedAt: sql`now()` } })
    console.log(`✓ ${email} (${role})`)
  }
  process.exit(0)
}

invite().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
