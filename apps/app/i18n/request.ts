import { cookies, headers } from "next/headers"
import { getRequestConfig } from "next-intl/server"

import { defaultLocale, isLocale, type Locale } from "./config"

// Locale: NEXT_LOCALE cookie → browser language → Slovak. No locale in the URL (internal tool).
async function resolveLocale(): Promise<Locale> {
  const cookieLocale = (await cookies()).get("NEXT_LOCALE")?.value
  if (isLocale(cookieLocale)) return cookieLocale

  const browserLocale = (await headers()).get("accept-language")?.split(",")[0]?.split("-")[0]
  return isLocale(browserLocale) ? browserLocale : defaultLocale
}

export default getRequestConfig(async () => {
  const locale = await resolveLocale()
  return { locale, messages: (await import(`../messages/${locale}.json`)).default }
})
