import Link from "next/link"
import { getFormatter, getTranslations } from "next-intl/server"
import { Button } from "@lemhauz/ui/button"

import { StatusBadge } from "@/features/applications/components/StatusBadge"
import { listApplications } from "@/features/applications/data/applications"
import { requireApplicationsAccess } from "@/features/applications/guard"

export default async function ApplicationsPage() {
  await requireApplicationsAccess()
  const [t, format, applications] = await Promise.all([getTranslations("applications"), getFormatter(), listApplications()])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-2xl flex-col gap-2">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{t("title")}</h1>
          <p className="leading-relaxed">{t("lead")}</p>
        </div>
        <Button asChild size="md">
          <Link href="/apps/new">{t("newButton")}</Link>
        </Button>
      </div>

      {applications.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong p-10">
          <p className="text-lg font-medium text-fg-strong">{t("empty.title")}</p>
          <p>{t("empty.text")}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-4">
          {applications.map((application) => (
            <li key={application.id}>
              <Link
                href={`/apps/${application.slug}`}
                className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-medium text-fg-strong">{application.name}</h2>
                  <StatusBadge status={application.status} />
                </div>
                <p className="line-clamp-2 text-sm leading-relaxed">{application.description ?? t("noDescription")}</p>
                <p className="mt-auto text-xs text-fg-muted">
                  {t("updated", { date: format.dateTime(application.updatedAt, { dateStyle: "medium" }) })}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
