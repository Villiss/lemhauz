import type { Metadata } from "next"

import { relayConfig } from "./config"
import { getRelayDictionary, relayLocales, type RelayLocale } from "./i18n"

export function buildRelayMetadata(locale: RelayLocale): Metadata {
  const { meta } = getRelayDictionary(locale)
  const { path, ogLocale } = relayLocales[locale]

  return {
    metadataBase: new URL(relayConfig.siteUrl),
    // Absolute: RELAY is its own brand, not "… | Lemhauz".
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        Object.values(relayLocales).map(({ htmlLang, path: localePath }) => [htmlLang, localePath])
      ),
    },
    openGraph: { title: meta.title, description: meta.description, url: path, siteName: "RELAY", locale: ogLocale, type: "website" },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
    keywords: undefined,
    authors: undefined,
    appleWebApp: { title: "RELAY" },
  }
}
