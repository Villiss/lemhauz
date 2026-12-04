import type { Metadata } from "next"
import Link from "next/link"

import { SiteShell } from "@/components/SiteShell"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { DisplayHeading, Hero } from "@/components/ui/section"

export const metadata: Metadata = {
  title: "Stránka sa nenašla",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <SiteShell>
      <Hero className="min-h-[60vh] justify-center">
        <Eyebrow>404</Eyebrow>
        <DisplayHeading>Táto stránka neexistuje.</DisplayHeading>
        <p className="max-w-[640px] text-xl leading-[1.55]">
          Odkaz je zrejme starý alebo v ňom je preklep. Pokračujte na hlavnú stránku.
        </p>
        <div className="pt-2">
          <Button asChild>
            <Link href="/">Späť na hlavnú stránku</Link>
          </Button>
        </div>
      </Hero>
    </SiteShell>
  )
}
