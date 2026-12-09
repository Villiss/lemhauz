import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

// The internal app owns the database credentials.
config({ path: "../../apps/app/.env.local" })

export default defineConfig({
  schema: "./src/schema/index.ts",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
  strict: true,
})
