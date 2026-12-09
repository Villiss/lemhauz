import { z } from "zod"
import { applicationPlatforms } from "@lemhauz/db/enums"

// R2 accepts up to 5 GB in one PUT; 2 GB covers app builds with room to spare.
export const maxUploadBytes = 2 * 1024 * 1024 * 1024
export const defaultContentType = "application/octet-stream"

export const versionInputSchema = z.object({
  version: z.string().trim().min(1, "versionRequired").max(40, "versionTooLong"),
  platform: z.enum(applicationPlatforms),
  notes: z
    .string()
    .trim()
    .max(2000, "notesTooLong")
    .optional()
    .transform((value) => value || undefined),
})
export type VersionInput = z.infer<typeof versionInputSchema>

export const uploadRequestSchema = z.object({
  fileName: z.string().trim().min(1, "fileNameRequired").max(200, "fileNameTooLong"),
  // Browsers report "" for unknown types (e.g. .ipa) — fall back to a generic binary type.
  contentType: z
    .string()
    .max(100)
    .transform((value) => value || defaultContentType),
  sizeBytes: z.number().int().positive("fileEmpty").max(maxUploadBytes, "fileTooLarge"),
})
export type UploadRequest = z.infer<typeof uploadRequestSchema>

/** Keeps names readable but safe as an object key segment. */
export function sanitizeFileName(fileName: string): string {
  const cleaned = fileName
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return cleaned.slice(-120) || "file"
}

// Everything of an application lives under one prefix, so deleting it can't leave orphans in R2.
export const applicationStoragePrefix = (applicationId: string) => `applications/${applicationId}/`
export const versionStoragePrefix = (applicationId: string, versionId: string) =>
  `${applicationStoragePrefix(applicationId)}versions/${versionId}/`
export const fileObjectKey = (applicationId: string, versionId: string, fileId: string, fileName: string) =>
  `${versionStoragePrefix(applicationId, versionId)}${fileId}/${sanitizeFileName(fileName)}`
