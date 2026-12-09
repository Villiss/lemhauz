"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { canManageApplications } from "@/lib/permissions"
import { requireSession } from "@/lib/session"
import { createUploadUrl } from "@/lib/storage"
import { confirmFile, createPendingFile, createVersion, deleteFile, deleteVersion } from "./data/versions"
import { uploadRequestSchema, versionInputSchema, type UploadRequest } from "./domain/version"

// Public endpoints: each action re-checks session and role. Error values are translation keys.

const applicationsPath = "/apps"

async function requireApplicationManager() {
  const { user } = await requireSession()
  if (!canManageApplications(user.role)) redirect("/")
  return user
}

const refreshApplications = () => revalidatePath(applicationsPath, "layout")

export type VersionFormState =
  | { status: "idle" }
  | { status: "created" }
  | { status: "error"; fieldErrors: Partial<Record<string, string>>; formError?: string }

export async function createVersionAction(
  applicationId: string,
  _: VersionFormState,
  formData: FormData
): Promise<VersionFormState> {
  const user = await requireApplicationManager()
  const parsed = versionInputSchema.safeParse({
    version: formData.get("version"),
    platform: formData.get("platform"),
    notes: formData.get("notes") ?? undefined,
  })
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: Object.fromEntries(parsed.error.issues.map((issue) => [issue.path.join("."), issue.message])),
    }
  }

  const result = await createVersion(applicationId, parsed.data, user.id)
  if (result === "duplicate") return { status: "error", fieldErrors: { version: "versionDuplicate" } }

  refreshApplications()
  return { status: "created" }
}

export async function deleteVersionAction(versionId: string): Promise<void> {
  await requireApplicationManager()
  await deleteVersion(versionId)
  refreshApplications()
}

export type UploadTicket = { ok: true; fileId: string; uploadUrl: string; contentType: string } | { ok: false; error: string }

/** Step 1 of an upload: validate, register the file as pending, hand out a signed PUT URL. */
export async function requestUploadAction(versionId: string, request: UploadRequest): Promise<UploadTicket> {
  const user = await requireApplicationManager()
  const parsed = uploadRequestSchema.safeParse(request)
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "uploadFailed" }

  const pending = await createPendingFile(versionId, parsed.data, user.id)
  if (!pending) return { ok: false, error: "versionNotFound" }

  const uploadUrl = await createUploadUrl(pending.objectKey, pending.contentType)
  return { ok: true, fileId: pending.id, uploadUrl, contentType: pending.contentType }
}

/** Step 3 of an upload (after the browser PUT): the server checks R2 before showing the file. */
export async function completeUploadAction(fileId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireApplicationManager()
  const result = await confirmFile(fileId)
  if (result !== "ready") return { ok: false, error: "uploadNotConfirmed" }
  refreshApplications()
  return { ok: true }
}

export async function deleteFileAction(fileId: string): Promise<void> {
  await requireApplicationManager()
  await deleteFile(fileId)
  refreshApplications()
}
