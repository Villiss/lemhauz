import { getTranslations } from "next-intl/server"
import { userRoles, type UserRole } from "@lemhauz/db/enums"

import { requireSession } from "@/lib/session"

const isUserRole = (value: string): value is UserRole => (userRoles as readonly string[]).includes(value)

export default async function DashboardPage() {
  const { user } = await requireSession()
  const t = await getTranslations("dashboard")
  const role = isUserRole(user.role) ? user.role : "member"

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">
        {t("title", { name: user.name })}
      </h1>
      <p className="text-lg leading-relaxed">{t("lead")}</p>
      <p className="text-sm text-fg-muted">{t("role", { role: t(`roles.${role}`) })}</p>
    </div>
  )
}
