"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

import { authClient } from "@/lib/auth-client"

export function SignOutButton() {
  const t = useTranslations("common")
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    await authClient.signOut()
    router.replace("/login")
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className="min-h-11 text-sm text-fg underline underline-offset-4 hover:text-fg-strong disabled:opacity-50"
    >
      {t("signOut")}
    </button>
  )
}
