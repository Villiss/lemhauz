import "server-only"

import { randomUUID } from "node:crypto"
import { and, desc, eq, inArray } from "drizzle-orm"
import { getDb, schema, type ApplicationPlatform } from "@lemhauz/db"

import { deleteObjects, deletePrefix, getObjectSize } from "@/lib/storage"
import { fileObjectKey, versionStoragePrefix, type UploadRequest, type VersionInput } from "../domain/version"

// Data access for versions and their files. Callers authorize first; returns DTOs only.

export interface ApplicationFileDto {
  id: string
  fileName: string
  sizeBytes: number
  createdAt: Date
}

export interface ApplicationVersionDto {
  id: string
  version: string
  platform: ApplicationPlatform
  notes: string | null
  createdAt: Date
  files: ApplicationFileDto[]
}

const uniqueViolation = "23505"
const hasCode = (value: unknown): value is { code: unknown } => typeof value === "object" && value !== null && "code" in value

// Drizzle wraps the driver error (code lives on `cause`); accept both shapes.
function isUniqueViolation(error: unknown): boolean {
  if (hasCode(error) && error.code === uniqueViolation) return true
  return error instanceof Error && hasCode(error.cause) && error.cause.code === uniqueViolation
}

export async function listVersionsWithFiles(applicationId: string): Promise<ApplicationVersionDto[]> {
  const db = getDb()
  const versions = await db
    .select({
      id: schema.applicationVersion.id,
      version: schema.applicationVersion.version,
      platform: schema.applicationVersion.platform,
      notes: schema.applicationVersion.notes,
      createdAt: schema.applicationVersion.createdAt,
    })
    .from(schema.applicationVersion)
    .where(eq(schema.applicationVersion.applicationId, applicationId))
    .orderBy(desc(schema.applicationVersion.createdAt))
  if (versions.length === 0) return []

  const files = await db
    .select({
      id: schema.applicationFile.id,
      versionId: schema.applicationFile.versionId,
      fileName: schema.applicationFile.fileName,
      sizeBytes: schema.applicationFile.sizeBytes,
      createdAt: schema.applicationFile.createdAt,
    })
    .from(schema.applicationFile)
    .where(
      and(
        inArray(schema.applicationFile.versionId, versions.map((version) => version.id)),
        eq(schema.applicationFile.status, "ready")
      )
    )
    .orderBy(desc(schema.applicationFile.createdAt))

  return versions.map((version) => ({
    ...version,
    files: files.filter((file) => file.versionId === version.id).map(({ versionId: _versionId, ...file }) => file),
  }))
}

export async function createVersion(
  applicationId: string,
  input: VersionInput,
  createdById: string
): Promise<"created" | "duplicate"> {
  try {
    await getDb().insert(schema.applicationVersion).values({
      id: randomUUID(),
      applicationId,
      version: input.version,
      platform: input.platform,
      notes: input.notes ?? null,
      createdById,
    })
    return "created"
  } catch (error) {
    if (isUniqueViolation(error)) return "duplicate"
    throw error
  }
}

async function getVersionOwner(versionId: string) {
  const [found] = await getDb()
    .select({ applicationId: schema.applicationVersion.applicationId })
    .from(schema.applicationVersion)
    .where(eq(schema.applicationVersion.id, versionId))
    .limit(1)
  return found ?? null
}

export async function deleteVersion(versionId: string): Promise<boolean> {
  const owner = await getVersionOwner(versionId)
  if (!owner) return false
  // Storage first: if it fails, the DB row (and the user's ability to retry) remains.
  await deletePrefix(versionStoragePrefix(owner.applicationId, versionId))
  await getDb().delete(schema.applicationVersion).where(eq(schema.applicationVersion.id, versionId))
  return true
}

/** Registers a pending upload and returns where in R2 it must go. */
export async function createPendingFile(versionId: string, request: UploadRequest, uploadedById: string) {
  const owner = await getVersionOwner(versionId)
  if (!owner) return null

  const id = randomUUID()
  const objectKey = fileObjectKey(owner.applicationId, versionId, id, request.fileName)
  await getDb().insert(schema.applicationFile).values({
    id,
    versionId,
    objectKey,
    fileName: request.fileName,
    contentType: request.contentType,
    sizeBytes: request.sizeBytes,
    uploadedById,
  })
  return { id, objectKey, contentType: request.contentType }
}

/** Marks an upload ready only if R2 really holds an object of the announced size. */
export async function confirmFile(fileId: string): Promise<"ready" | "missing" | "notFound"> {
  const db = getDb()
  const [file] = await db
    .select({ objectKey: schema.applicationFile.objectKey, sizeBytes: schema.applicationFile.sizeBytes })
    .from(schema.applicationFile)
    .where(eq(schema.applicationFile.id, fileId))
    .limit(1)
  if (!file) return "notFound"

  const storedSize = await getObjectSize(file.objectKey)
  if (storedSize !== file.sizeBytes) {
    // Wrong size = not what was announced (or still uploading); don't keep stray bytes around.
    if (storedSize !== null) await deleteObjects([file.objectKey])
    return "missing"
  }

  await db.update(schema.applicationFile).set({ status: "ready" }).where(eq(schema.applicationFile.id, fileId))
  return "ready"
}

export async function getReadyFile(fileId: string) {
  const [file] = await getDb()
    .select({ objectKey: schema.applicationFile.objectKey, fileName: schema.applicationFile.fileName })
    .from(schema.applicationFile)
    .where(and(eq(schema.applicationFile.id, fileId), eq(schema.applicationFile.status, "ready")))
    .limit(1)
  return file ?? null
}

export async function deleteFile(fileId: string): Promise<boolean> {
  const db = getDb()
  const [file] = await db
    .select({ objectKey: schema.applicationFile.objectKey })
    .from(schema.applicationFile)
    .where(eq(schema.applicationFile.id, fileId))
    .limit(1)
  if (!file) return false
  await deleteObjects([file.objectKey])
  await db.delete(schema.applicationFile).where(eq(schema.applicationFile.id, fileId))
  return true
}
