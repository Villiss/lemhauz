import { getFormatter, getTranslations } from "next-intl/server"

import { ConfirmActionButton } from "@/components/ConfirmActionButton"
import { listVersionsWithFiles } from "../data/versions"
import { createVersionAction, deleteFileAction, deleteVersionAction } from "../version-actions"
import { FileUploader } from "./FileUploader"
import { VersionForm } from "./VersionForm"

const byteUnits = [
  { unit: "gigabyte", size: 1024 ** 3 },
  { unit: "megabyte", size: 1024 ** 2 },
  { unit: "kilobyte", size: 1024 },
] as const

type Formatter = Awaited<ReturnType<typeof getFormatter>>

// Locale-aware "12,4 MB" / "12.4 MB".
function formatFileSize(format: Formatter, bytes: number) {
  const match = byteUnits.find(({ size }) => bytes >= size)
  if (!match) return format.number(bytes, { style: "unit", unit: "byte" })
  return format.number(bytes / match.size, { style: "unit", unit: match.unit, maximumFractionDigits: 1 })
}

export async function VersionsSection({ applicationId }: { applicationId: string }) {
  const [t, format, versions] = await Promise.all([
    getTranslations("versions"),
    getFormatter(),
    listVersionsWithFiles(applicationId),
  ])

  return (
    <section className="flex flex-col gap-6" aria-labelledby="versions-title">
      <div className="flex flex-col gap-1">
        <h2 id="versions-title" className="text-xl font-medium text-fg-strong">
          {t("title")}
        </h2>
        <p className="text-sm text-fg-muted">{t("lead")}</p>
      </div>

      <VersionForm action={createVersionAction.bind(null, applicationId)} />

      {versions.length === 0 ? (
        <p className="text-fg-muted">{t("empty")}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {versions.map((version) => (
            <li key={version.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="text-lg font-medium text-fg-strong">{version.version}</h3>
                  <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs">
                    {t(`platforms.${version.platform}`)}
                  </span>
                </div>
                <span className="text-xs text-fg-muted">
                  {t("created", { date: format.dateTime(version.createdAt, { dateStyle: "medium" }) })}
                </span>
              </div>

              {version.notes && <p className="whitespace-pre-line text-sm leading-relaxed">{version.notes}</p>}

              {version.files.length === 0 ? (
                <p className="text-sm text-fg-muted">{t("noFiles")}</p>
              ) : (
                <ul className="flex flex-col divide-y divide-line border-y border-line">
                  {version.files.map((file) => (
                    <li key={file.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
                      <span className="break-all text-sm text-fg-strong">{file.fileName}</span>
                      <span className="flex items-center gap-4 text-sm">
                        <span className="text-fg-muted">{formatFileSize(format, file.sizeBytes)}</span>
                        <a
                          href={`/files/${file.id}`}
                          className="inline-flex min-h-11 items-center text-fg-strong underline underline-offset-4 hover:text-fg"
                        >
                          {t("download")}
                        </a>
                        <ConfirmActionButton
                          label={t("deleteFile")}
                          confirmMessage={t("deleteFileConfirm", { fileName: file.fileName })}
                          onConfirm={deleteFileAction.bind(null, file.id)}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <FileUploader versionId={version.id} />
                <ConfirmActionButton
                  label={t("delete")}
                  confirmMessage={t("deleteConfirm", { version: version.version })}
                  onConfirm={deleteVersionAction.bind(null, version.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
