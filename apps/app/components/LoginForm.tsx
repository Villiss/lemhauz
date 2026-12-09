"use client"

import { useState, type FormEvent } from "react"
import { useTranslations } from "next-intl"
import { Button } from "@lemhauz/ui/button"
import { Input } from "@lemhauz/ui/input"

import { authClient } from "@/lib/auth-client"

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; email: string } | { kind: "error"; message: string }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const tooManyRequestsStatus = 429

export function LoginForm({ hasExpiredLink }: { hasExpiredLink: boolean }) {
  const t = useTranslations("login")
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>(
    hasExpiredLink ? { kind: "error", message: t("errors.linkExpired") } : { kind: "idle" }
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()
    if (!emailPattern.test(normalizedEmail)) {
      setStatus({ kind: "error", message: t("errors.invalidEmail") })
      return
    }

    setStatus({ kind: "sending" })
    const { error } = await authClient.signIn.magicLink({
      email: normalizedEmail,
      callbackURL: "/",
      errorCallbackURL: "/login?error=link",
    })

    if (!error) {
      setStatus({ kind: "sent", email: normalizedEmail })
      return
    }
    setStatus({
      kind: "error",
      message: error.status === tooManyRequestsStatus ? t("errors.tooManyAttempts") : t("errors.generic"),
    })
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold text-fg-strong">{t("sentTitle")}</h2>
        <p className="leading-relaxed">{t("sentText", { email: status.email })}</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="self-start text-sm text-fg-strong underline underline-offset-4 hover:text-fg"
        >
          {t("useAnotherEmail")}
        </button>
      </div>
    )
  }

  const isSending = status.kind === "sending"
  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm text-fg">
          {t("emailLabel")}
        </label>
        <Input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoFocus
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSending}
          aria-invalid={status.kind === "error"}
          aria-describedby={status.kind === "error" ? "login-error" : undefined}
        />
      </div>
      {status.kind === "error" && (
        <p id="login-error" role="alert" className="text-sm text-fg-strong">
          {status.message}
        </p>
      )}
      <Button type="submit" size="md" disabled={isSending} className="w-full">
        {isSending ? t("sending") : t("submit")}
      </Button>
    </form>
  )
}
