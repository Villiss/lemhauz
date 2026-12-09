import { getTranslations } from "next-intl/server"

import { SignOutButton } from "@/components/SignOutButton"
import { WorkspaceNav } from "@/components/WorkspaceNav"
import { canManageApplications } from "@/lib/permissions"
import { requireSession } from "@/lib/session"

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { user } = await requireSession()
  const t = await getTranslations("common")

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line-subtle">
        <div className="mx-auto flex w-full max-w-container items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-6">
            <span className="text-lg font-semibold uppercase tracking-[0.04em] text-fg-strong">{t("appName")}</span>
            <WorkspaceNav canManageApplications={canManageApplications(user.role)} />
          </div>
          <div className="flex items-center gap-5 text-sm">
            <span className="text-fg-muted">{user.email}</span>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-container flex-1 px-6 py-12">{children}</main>
    </div>
  )
}
