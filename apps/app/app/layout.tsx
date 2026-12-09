import type { Metadata } from "next"
import { Roboto } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getTranslations } from "next-intl/server"

import "./globals.css"

const roboto = Roboto({ variable: "--font-sans", subsets: ["latin", "latin-ext"] })

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common")
  return { title: t("appName"), robots: { index: false, follow: false } }
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  return (
    <html lang={locale}>
      <body className={roboto.variable}>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
