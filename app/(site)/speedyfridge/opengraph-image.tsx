import { ogImageSize, renderOgImage } from "@/lib/og"

export const alt = "SpeedyFridge"
export const size = ogImageSize
export const contentType = "image/png"

export default async function OpengraphImage() {
  return renderOgImage({
    eyebrow: "SPEEDYFRIDGE",
    title: "Vieš, čo máš doma.",
    subtitle: "A čo treba zjesť skôr, než to vyhodíš.",
    // Lemhauz mark would mislead here; the app gets its own icon once it exists.
    hasBrandMark: false,
  })
}
