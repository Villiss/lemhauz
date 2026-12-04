import { homeContent } from "@/lib/homeContent"
import { ogImageSize, renderOgImage } from "@/lib/og"

export const alt = homeContent.hero.title
export const size = ogImageSize
export const contentType = "image/png"

export default async function OpengraphImage() {
  return renderOgImage({ eyebrow: "LEMHAUZ", title: homeContent.hero.title })
}
