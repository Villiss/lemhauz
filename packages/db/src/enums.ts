// Plain value lists shared with browser code: no drizzle/pg imports here, so client bundles stay DB-free.

export const userRoles = ["admin", "member", "contractor"] as const
export type UserRole = (typeof userRoles)[number]

export const applicationStatuses = ["idea", "development", "testing", "live", "archived"] as const
export type ApplicationStatus = (typeof applicationStatuses)[number]

export const applicationLinkKinds = [
  "production",
  "staging",
  "appStore",
  "googlePlay",
  "testFlight",
  "repository",
  "design",
  "documentation",
  "other",
] as const
export type ApplicationLinkKind = (typeof applicationLinkKinds)[number]

export const applicationPlatforms = ["ios", "android", "web", "desktop", "other"] as const
export type ApplicationPlatform = (typeof applicationPlatforms)[number]

// "pending" = upload URL issued, object not confirmed yet; only "ready" files are shown.
export const fileStatuses = ["pending", "ready"] as const
export type FileStatus = (typeof fileStatuses)[number]
