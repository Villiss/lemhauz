import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const ogImageSize = { width: 1200, height: 630 }

interface OgImageOptions {
  eyebrow: string
  title: string
  subtitle?: string
  hasBrandMark?: boolean
  // Other brands hosted here (e.g. RELAY) pass their own colors.
  palette?: { background: string; text: string; muted: string }
}

const lemhauzPalette = { background: "#0A0A0A", text: "#F5F5F5", muted: "#8A8A8A" }

// Satori needs TTF/OTF/WOFF (no woff2, no variable fonts), so static Roboto cuts live in assets/fonts.
// Literal paths (not a helper with dynamic segments) let Vercel trace just these files.

// Shared social-share card in the site's style; each page's opengraph-image.tsx just passes its texts.
export async function renderOgImage({ eyebrow, title, subtitle, hasBrandMark = true, palette = lemhauzPalette }: OgImageOptions) {
  const [robotoRegular, robotoBold, logoMark] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Roboto-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Roboto-Bold.ttf")),
    readFile(join(process.cwd(), "public/1.png")),
  ])
  const logoSrc = `data:image/png;base64,${logoMark.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: palette.background,
          color: palette.text,
          fontFamily: "Roboto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
          {hasBrandMark && <img src={logoSrc} width={56} height={56} alt="" />}
          <div style={{ fontSize: 28, letterSpacing: 3, color: palette.muted }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 34, lineHeight: 1.4, color: palette.muted }}>{subtitle}</div>}
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: "Roboto", data: robotoRegular, weight: 400, style: "normal" },
        { name: "Roboto", data: robotoBold, weight: 700, style: "normal" },
      ],
    }
  )
}
