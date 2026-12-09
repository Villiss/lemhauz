import "server-only"

import { createTranslator } from "next-intl"
import { Resend } from "resend"

import { defaultLocale } from "@/i18n/config"
import messages from "@/messages/sk.json"
import { serverEnv } from "./env"

const resend = new Resend(serverEnv.RESEND_API_KEY)

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// The request locale isn't known when Better Auth sends the email, so it goes out in the default language.
export async function sendMagicLinkEmail(to: string, url: string) {
  const t = createTranslator({ locale: defaultLocale, messages, namespace: "email" })
  const safeUrl = escapeHtml(url)

  const { error } = await resend.emails.send({
    from: serverEnv.AUTH_EMAIL_FROM,
    to,
    subject: t("subject"),
    text: `${t("body")}\n\n${url}\n\n${t("ignore")}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #0a0a0a;">
        <p style="line-height: 1.6;">${escapeHtml(t("body"))}</p>
        <p style="margin: 28px 0;">
          <a href="${safeUrl}" style="background: #0a0a0a; color: #f5f5f5; padding: 14px 24px; border-radius: 999px; text-decoration: none; display: inline-block;">${escapeHtml(t("button"))}</a>
        </p>
        <p style="font-size: 13px; color: #5a5a5a;">${escapeHtml(t("ignore"))}</p>
      </div>
    `,
  })

  // Surface delivery failures to Better Auth instead of pretending the link went out.
  if (error) throw new Error(`Magic link email failed: ${error.message}`)
}
