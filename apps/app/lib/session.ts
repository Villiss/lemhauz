import "server-only"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"

import { auth } from "./auth"

export const loginPath = "/login"

// The real authorization check (proxy.ts only does an optimistic cookie redirect).
// Deduplicated per request via React cache().
export const requireSession = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session || !session.user.isActive) redirect(loginPath)
  return session
})
