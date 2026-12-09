import { useTranslations } from "next-intl"
import type { ApplicationStatus } from "@lemhauz/db/enums"
import { cn } from "@lemhauz/ui/cn"

// Text label always present — status is never conveyed by color alone.
const statusStyles: Record<ApplicationStatus, string> = {
  idea: "border-line-strong text-fg-muted",
  development: "border-fg-muted text-fg",
  testing: "border-fg text-fg-strong",
  live: "border-fg-strong bg-fg-strong text-ink",
  archived: "border-line text-fg-muted line-through",
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const t = useTranslations("applications.statuses")
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium", statusStyles[status])}>
      {t(status)}
    </span>
  )
}
