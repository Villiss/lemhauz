import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres"
import { Pool } from "pg"

import * as schema from "./schema"

export type Database = NodePgDatabase<typeof schema>

let database: Database | undefined

// Neon hands out `sslmode=require`; pg treats it as verify-full today but warns on every cold start
// that the meaning will weaken in pg v9. Pin the strict mode explicitly so behaviour and logs stay clean.
export function withStrictSsl(connectionString: string): string {
  const url = new URL(connectionString)
  if (url.searchParams.get("sslmode") === "require") url.searchParams.set("sslmode", "verify-full")
  return url.toString()
}

// One pool per server instance (reused across requests and dev hot reloads).
export function getDb(): Database {
  if (database) return database

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to apps/app/.env.local (see .env.example).")
  }

  database = drizzle(new Pool({ connectionString: withStrictSsl(connectionString), max: 5 }), { schema })
  return database
}
