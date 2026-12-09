import Link from "next/link"
import { notFound } from "next/navigation"
import { getFormatter, getTranslations } from "next-intl/server"
import { Button } from "@lemhauz/ui/button"

import { ConfirmActionButton } from "@/components/ConfirmActionButton"
import { deleteApplicationAction } from "@/features/applications/actions"
import { StatusBadge } from "@/features/applications/components/StatusBadge"
import { VersionsSection } from "@/features/applications/components/VersionsSection"
import { getApplicationBySlug } from "@/features/applications/data/applications"
import { requireApplicationsAccess } from "@/features/applications/guard"

export default async function ApplicationDetailPage({ params }: PageProps<"/apps/[slug]">) {
  await requireApplicationsAccess()
  const { slug } = await params
  const [t, format, application] = await Promise.all([
    getTranslations("applications"),
    getFormatter(),
    getApplicationBySlug(slug),
  ])
  if (!application) notFound()

  return (
    <div className="flex max-w-3xl flex-col gap-10">
      <Link href="/apps" className="text-sm text-fg underline underline-offset-4 hover:text-fg-strong">
        {t("back")}
      </Link>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{application.name}</h1>
          <StatusBadge status={application.status} />
        </div>
        <p className="whitespace-pre-line text-lg leading-relaxed">{application.description ?? t("noDescription")}</p>
        <p className="text-sm text-fg-muted">
          {t("updated", { date: format.dateTime(application.updatedAt, { dateStyle: "medium", timeStyle: "short" }) })}
        </p>
      </div>

      <section className="flex flex-col gap-4" aria-labelledby="links-title">
        <h2 id="links-title" className="text-xl font-medium text-fg-strong">
          {t("linksTitle")}
        </h2>
        {application.links.length === 0 ? (
          <p className="text-fg-muted">{t("noLinks")}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-line border-y border-line">
            {application.links.map((link) => (
              <li key={link.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                <span className="text-sm text-fg-muted">{link.label ?? t(`linkKinds.${link.kind}`)}</span>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-fg-strong underline underline-offset-4 hover:text-fg"
                >
                  {link.url}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <VersionsSection applicationId={application.id} />

      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-6">
        <Button asChild size="md" variant="secondary">
          <Link href={`/apps/${application.slug}/edit`}>{t("edit")}</Link>
        </Button>
        <ConfirmActionButton
          label={t("delete")}
          confirmMessage={t("deleteConfirm", { name: application.name })}
          onConfirm={deleteApplicationAction.bind(null, application.id)}
        />
      </div>
    </div>
  )
}
