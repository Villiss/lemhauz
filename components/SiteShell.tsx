import type { ReactNode } from "react"

import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteMotion } from "@/components/SiteMotion"

// Header, footer and motion for every page — used by app/(site)/layout.tsx and app/not-found.tsx.
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-fg-strong focus:px-5 focus:py-3 focus:text-ink"
      >
        Preskočiť na obsah
      </a>
      <SiteHeader />
      <main id="obsah">{children}</main>
      <SiteFooter />
      <SiteMotion />
    </>
  )
}
