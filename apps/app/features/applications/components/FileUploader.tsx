"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { Button } from "@lemhauz/ui/button"

import { completeUploadAction, requestUploadAction } from "../version-actions"

type UploadStatus =
  | { kind: "uploading"; fileName: string; percent: number }
  | { kind: "done"; fileName: string }
  | { kind: "error"; fileName: string; error: string }

// XHR instead of fetch: fetch can't report upload progress, and builds can be hundreds of MB.
function putWithProgress(url: string, file: File, contentType: string, onProgress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest()
    request.open("PUT", url)
    request.setRequestHeader("content-type", contentType)
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100))
    }
    request.onload = () => (request.status >= 200 && request.status < 300 ? resolve() : reject(new Error(String(request.status))))
    request.onerror = () => reject(new Error("network"))
    request.send(file)
  })
}

export function FileUploader({ versionId }: { versionId: string }) {
  const t = useTranslations("versions")
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [statuses, setStatuses] = useState<UploadStatus[]>([])
  const isUploading = statuses.some((status) => status.kind === "uploading")

  const setStatus = (index: number, status: UploadStatus) =>
    setStatuses((current) => current.map((item, itemIndex) => (itemIndex === index ? status : item)))

  const uploadOne = async (file: File, index: number) => {
    const ticket = await requestUploadAction(versionId, {
      fileName: file.name,
      contentType: file.type,
      sizeBytes: file.size,
    })
    if (!ticket.ok) return setStatus(index, { kind: "error", fileName: file.name, error: ticket.error })

    try {
      await putWithProgress(ticket.uploadUrl, file, ticket.contentType, (percent) =>
        setStatus(index, { kind: "uploading", fileName: file.name, percent })
      )
    } catch {
      return setStatus(index, { kind: "error", fileName: file.name, error: "uploadFailed" })
    }

    const completed = await completeUploadAction(ticket.fileId)
    setStatus(index, completed.ok ? { kind: "done", fileName: file.name } : { kind: "error", fileName: file.name, error: completed.error })
  }

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const selected = Array.from(files)
    setStatuses(selected.map((file) => ({ kind: "uploading", fileName: file.name, percent: 0 })))
    // Sequential: keeps bandwidth on one file at a time, so progress is meaningful.
    for (const [index, file] of selected.entries()) await uploadOne(file, index)
    if (inputRef.current) inputRef.current.value = ""
    router.refresh()
  }

  const statusText = (status: UploadStatus) => {
    if (status.kind === "uploading") return t("uploading", { fileName: status.fileName, percent: status.percent })
    if (status.kind === "done") return t("uploaded", { fileName: status.fileName })
    return `${status.fileName}: ${t(`errors.${status.error}` as "errors.generic")}`
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="file"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => handleFiles(event.target.files)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="secondary" size="sm" disabled={isUploading} onClick={() => inputRef.current?.click()}>
          {t("upload")}
        </Button>
        <span className="text-xs text-fg-muted">{t("uploadHint")}</span>
      </div>
      {statuses.length > 0 && (
        <ul aria-live="polite" className="flex flex-col gap-1 text-sm">
          {statuses.map((status, index) => (
            <li key={`${status.fileName}-${index}`} className={status.kind === "error" ? "text-fg-strong" : "text-fg"}>
              {statusText(status)}
              {status.kind === "uploading" && (
                <progress value={status.percent} max={100} className="ml-3 h-1.5 w-32 align-middle accent-fg-strong" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
