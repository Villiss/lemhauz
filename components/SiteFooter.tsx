import Link from "next/link"

import { Container } from "@/components/ui/section"
import { companyData } from "@/lib/data"

export function SiteFooter() {
  const { fullName, companyId, location, socialLinks, privacyPolicy } = companyData
  const legalLine = [`© ${new Date().getFullYear()} ${fullName}`, companyId && `IČO ${companyId}`, location]
    .filter(Boolean)
    .join(" · ")

  return (
    <footer className="border-t border-line-subtle">
      <Container className="flex flex-wrap justify-between gap-4 py-10 text-sm text-fg-muted">
        <p>{legalLine}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href={privacyPolicy.href} className="underline underline-offset-4 transition-colors hover:text-fg-strong">
              {privacyPolicy.label}
            </Link>
          </li>
          {socialLinks.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-fg-strong"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
