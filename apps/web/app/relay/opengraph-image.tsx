import { getRelayDictionary } from "@/features/relay/i18n"
import { ogImageSize, renderOgImage } from "@/lib/og"

const { hero } = getRelayDictionary("en")

export const alt = `RELAY — ${hero.titleLine1} ${hero.titleLine2}`
export const size = ogImageSize
export const contentType = "image/png"

export default async function OpengraphImage() {
  return renderOgImage({
    eyebrow: "RELAY.",
    title: `${hero.titleLine1} ${hero.titleLine2}`.toUpperCase(),
    subtitle: hero.lead,
    hasBrandMark: false,
    palette: { background: "#101510", text: "#F5F5EF", muted: "#A0AA9E" },
  })
}
