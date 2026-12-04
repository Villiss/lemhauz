// Everything RELAY links to is configured here via env — nothing is rendered until it exists.
const optionalUrl = (value: string | undefined) => (value && value.trim().length > 0 ? value.trim() : undefined)

export const relayConfig = {
  siteUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_SITE_URL) ?? "https://lemhauz.sk",
  appStoreUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_APP_STORE_URL),
  googlePlayUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_GOOGLE_PLAY_URL),
  privacyUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_PRIVACY_URL),
  termsUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_TERMS_URL),
  contactEmail: optionalUrl(process.env.NEXT_PUBLIC_RELAY_CONTACT_EMAIL),
  instagramUrl: optionalUrl(process.env.NEXT_PUBLIC_RELAY_INSTAGRAM_URL),
}

export interface RelayPhotoAsset {
  src: string
  width: number
  height: number
}

export type RelayPhotoSlot = "hero" | "concept" | "memories1" | "memories2" | "memories3"

// Licensed photography in /public/relay. A missing slot renders a neutral baton-pattern panel.
// Current files: Unsplash License (free, no attribution required) — source pages:
// hero unsplash.com/photos/oGv9xIl7DkY · concept unsplash.com/photos/Y0woUmyxGrw
// memories1 unsplash.com/photos/-UYedjT31zY · memories2 unsplash.com/photos/CVvFVQ_-oUg
// memories3 unsplash.com/photos/8TJbrQGKFyU
export const relayPhotos: Partial<Record<RelayPhotoSlot, RelayPhotoAsset>> = {
  hero: { src: "/relay/hero.jpg", width: 1400, height: 933 },
  concept: { src: "/relay/concept.jpg", width: 2400, height: 1467 },
  memories1: { src: "/relay/memories-1.jpg", width: 1600, height: 1354 },
  memories2: { src: "/relay/memories-2.jpg", width: 1400, height: 1864 },
  memories3: { src: "/relay/memories-3.jpg", width: 1400, height: 930 },
}
