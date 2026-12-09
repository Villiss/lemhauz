import { Barlow_Condensed } from "next/font/google"

import { SiteMotion } from "@/components/SiteMotion"

// Condensed athletic face for RELAY headlines; body text stays on the site's Roboto.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
})

export default function RelayLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={barlowCondensed.variable}>
      {children}
      <SiteMotion />
    </div>
  )
}
