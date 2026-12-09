import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres"
import { Pool } from "pg"

import * as schema from "./schema"

export type Database = NodePgDatabase<typeof schema>

let database: Database | undefined

// One pool per server instance (reused across requests and dev hot reloads).
export function getDb(): Database {
  if (database) return database

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to apps/app/.env.local (see .env.example).")
  }

  database = drizzle(new Pool({ connectionString, max: 5 }), { schema })
  return database
}
