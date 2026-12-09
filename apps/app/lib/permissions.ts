import type { UserRole } from "@lemhauz/db/enums"

// Single place for "who may do what". Contractors get project-scoped access in a later phase.
const applicationManagers: readonly UserRole[] = ["admin", "member"]

export const canManageApplications = (role: string): boolean =>
  (applicationManagers as readonly string[]).includes(role)
