import Link from "next/link"

import { ScrollLink } from "@/components/ScrollLink"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"
import { Container } from "@/components/ui/section"
import { companyData } from "@/lib/data"

export function SiteHeader() {
  return (
    <header className="border-b border-line-subtle">
      <Container className="flex items-center justify-between gap-4 py-5">
        <Link href="/" aria-label={`${companyData.name} – hlavná stránka`}>
          <Logo />
        </Link>
        <nav aria-label="Hlavná navigácia" className="flex items-center gap-7">
          {/* Below md only the CTA stays — four wrapped links would take three rows on a phone. */}
          <ul className="hidden items-center gap-7 text-[15px] md:flex">
            {companyData.navigation.map((item) => (
              <li key={item.targetId}>
                <ScrollLink targetId={item.targetId} className="text-fg transition-colors hover:text-fg-strong">
                  {item.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
          <Button asChild size="sm">
            <ScrollLink targetId="kontakt">Konzultácia zdarma</ScrollLink>
          </Button>
        </nav>
      </Container>
    </header>
  )
}
