import "server-only"

import {
  DeleteObjectsCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

import { getStorageEnv } from "./env"

// Private R2 bucket. Browsers never get credentials — only short-lived signed URLs for one object.

const storageEnv = getStorageEnv()
const s3 = new S3Client({
  region: "auto",
  endpoint: storageEnv.R2_ENDPOINT,
  // <endpoint>/<bucket>/<key> instead of <bucket>.<endpoint>: browser uploads then hit the exact
  // origin allowed in the CSP (connect-src) and in R2's CORS policy.
  forcePathStyle: true,
  credentials: { accessKeyId: storageEnv.R2_ACCESS_KEY_ID, secretAccessKey: storageEnv.R2_SECRET_ACCESS_KEY },
})
const bucket = storageEnv.R2_BUCKET

const uploadUrlTtlSeconds = 15 * 60
const downloadUrlTtlSeconds = 5 * 60

export const storageOrigin = new URL(storageEnv.R2_ENDPOINT).origin

/** Signed PUT valid for one object, one content type and a short time. */
export function createUploadUrl(objectKey: string, contentType: string) {
  return getSignedUrl(s3, new PutObjectCommand({ Bucket: bucket, Key: objectKey, ContentType: contentType }), {
    expiresIn: uploadUrlTtlSeconds,
    // Sign the content type too, so the URL can't be reused to store a different kind of file.
    signableHeaders: new Set(["content-type"]),
  })
}

/** Signed GET that downloads under the original file name. */
export function createDownloadUrl(objectKey: string, fileName: string) {
  const encodedName = encodeURIComponent(fileName)
  return getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: bucket,
      Key: objectKey,
      ResponseContentDisposition: `attachment; filename*=UTF-8''${encodedName}`,
    }),
    { expiresIn: downloadUrlTtlSeconds }
  )
}

/** Size of a stored object, or null if it isn't there (e.g. the upload never finished). */
export async function getObjectSize(objectKey: string): Promise<number | null> {
  try {
    const head = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: objectKey }))
    return head.ContentLength ?? null
  } catch (error) {
    if (error instanceof Error && (error.name === "NotFound" || error.name === "NoSuchKey")) return null
    throw error
  }
}

const deleteBatchSize = 1000 // S3 DeleteObjects limit

export async function deleteObjects(objectKeys: string[]) {
  for (let start = 0; start < objectKeys.length; start += deleteBatchSize) {
    const batch = objectKeys.slice(start, start + deleteBatchSize)
    await s3.send(new DeleteObjectsCommand({ Bucket: bucket, Delete: { Objects: batch.map((Key) => ({ Key })), Quiet: true } }))
  }
}

/** Deletes everything under a prefix — also catches objects whose upload was never confirmed. */
export async function deletePrefix(prefix: string) {
  let continuationToken: string | undefined
  do {
    const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken: continuationToken }))
    const keys = (page.Contents ?? []).flatMap((object) => (object.Key ? [object.Key] : []))
    if (keys.length > 0) await deleteObjects(keys)
    continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined
  } while (continuationToken)
}
