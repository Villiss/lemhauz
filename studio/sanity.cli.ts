import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  // Deployed Studio lives at https://lemhauz.sanity.studio
  studioHost: 'lemhauz',
  deployment: {
    autoUpdates: true,
  },
  typegen: {
    enabled: true,
    // Queries live in the Next.js app one level up.
    path: '../lib/sanity/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../sanity.types.ts',
    overloadClientMethods: true,
  },
})
