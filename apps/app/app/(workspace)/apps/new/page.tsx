import { getTranslations } from "next-intl/server"

import { createApplicationAction } from "@/features/applications/actions"
import { ApplicationForm } from "@/features/applications/components/ApplicationForm"
import { requireApplicationsAccess } from "@/features/applications/guard"

export default async function NewApplicationPage() {
  await requireApplicationsAccess()
  const t = await getTranslations("applications")

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{t("newTitle")}</h1>
      <ApplicationForm action={createApplicationAction} submitLabel={t("create")} cancelHref="/apps" />
    </div>
  )
}
