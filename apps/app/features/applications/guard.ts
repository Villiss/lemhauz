import "server-only"

import { redirect } from "next/navigation"

import { canManageApplications } from "@/lib/permissions"
import { requireSession } from "@/lib/session"

// Page-level gate for the applications area (actions re-check on their own).
export async function requireApplicationsAccess() {
  const session = await requireSession()
  if (!canManageApplications(session.user.role)) redirect("/")
  return session
}
