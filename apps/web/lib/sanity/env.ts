export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ""
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production"
// Pinned API version — bump deliberately, never "today's date" at runtime.
export const apiVersion = "2026-10-01"

// Lets the site build and run before Sanity is set up (sections backed by it just stay empty).
export const isSanityConfigured = projectId.length > 0
