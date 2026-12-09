import { getTranslations } from "next-intl/server"

import { LoginForm } from "@/components/LoginForm"

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams
  const t = await getTranslations("login")

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{t("title")}</h1>
          <p className="leading-relaxed">{t("lead")}</p>
        </div>
        <LoginForm hasExpiredLink={error === "link"} />
      </div>
    </main>
  )
}
