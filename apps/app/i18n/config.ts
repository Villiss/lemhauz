// The only place that lists languages. Adding one = new messages/<code>.json + an entry here.
export const locales = ["sk", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "sk"

export const isLocale = (value: string | undefined): value is Locale =>
  Boolean(value) && (locales as readonly string[]).includes(value as string)
