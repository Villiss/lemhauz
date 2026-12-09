import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"

import { updateApplicationAction } from "@/features/applications/actions"
import { ApplicationForm } from "@/features/applications/components/ApplicationForm"
import { getApplicationBySlug } from "@/features/applications/data/applications"
import { requireApplicationsAccess } from "@/features/applications/guard"

export default async function EditApplicationPage({ params }: PageProps<"/apps/[slug]/edit">) {
  await requireApplicationsAccess()
  const { slug } = await params
  const [t, application] = await Promise.all([getTranslations("applications"), getApplicationBySlug(slug)])
  if (!application) notFound()

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{t("editTitle")}</h1>
      <ApplicationForm
        action={updateApplicationAction.bind(null, application.id)}
        submitLabel={t("save")}
        cancelHref={`/apps/${application.slug}`}
        initialValues={{
          name: application.name,
          description: application.description ?? "",
          status: application.status,
          links: application.links.map(({ kind, url, label }) => ({ kind, url, label: label ?? "" })),
        }}
      />
    </div>
  )
}
