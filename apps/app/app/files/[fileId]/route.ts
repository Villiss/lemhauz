import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { getReadyFile } from "@/features/applications/data/versions"
import { auth } from "@/lib/auth"
import { canManageApplications } from "@/lib/permissions"
import { createDownloadUrl } from "@/lib/storage"

// Stable in-app link for a file. Checks access on every click, then redirects to a 5-minute signed URL,
// so a shared /files/… link is useless to anyone without access.
export async function GET(_request: Request, { params }: RouteContext<"/files/[fileId]">) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user.isActive || !canManageApplications(session.user.role)) {
    return new NextResponse(null, { status: 404 })
  }

  const { fileId } = await params
  const file = await getReadyFile(fileId)
  if (!file) return new NextResponse(null, { status: 404 })

  return NextResponse.redirect(await createDownloadUrl(file.objectKey, file.fileName), { status: 303 })
}
