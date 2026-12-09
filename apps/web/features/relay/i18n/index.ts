import { en, type RelayDictionary } from "./en"
import { sk } from "./sk"

// Adding a language = new dictionary file + one entry here.
export const relayLocales = {
  en: { dictionary: en, path: "/relay", label: "EN", htmlLang: "en", ogLocale: "en_US" },
  sk: { dictionary: sk, path: "/relay/sk", label: "SK", htmlLang: "sk", ogLocale: "sk_SK" },
} as const

export type RelayLocale = keyof typeof relayLocales
export const defaultRelayLocale: RelayLocale = "en"

export const getRelayDictionary = (locale: RelayLocale): RelayDictionary => relayLocales[locale].dictionary

export const formatMessage = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match))

export type { RelayDictionary }
