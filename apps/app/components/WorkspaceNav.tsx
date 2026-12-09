"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { cn } from "@lemhauz/ui/cn"

const navItems = [
  { href: "/", key: "overview", isRestricted: false },
  { href: "/apps", key: "applications", isRestricted: true },
] as const

// Restricted items are hidden (not just blocked) for roles that can't open them.
export function WorkspaceNav({ canManageApplications }: { canManageApplications: boolean }) {
  const t = useTranslations("nav")
  const pathname = usePathname()
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <nav aria-label={t("label")}>
      <ul className="flex gap-1 text-sm">
        {navItems.filter((item) => !item.isRestricted || canManageApplications).map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-4 transition-colors",
                isActive(item.href) ? "bg-surface text-fg-strong" : "text-fg hover:text-fg-strong"
              )}
            >
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
