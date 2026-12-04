import { SiteShell } from "@/components/SiteShell"

// Shared shell for every marketing page — a new page only needs app/(site)/<route>/page.tsx.
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <SiteShell>{children}</SiteShell>
}
