import { Eyebrow } from "@/components/ui/eyebrow"
import { Container } from "@/components/ui/section"
import type { HomeContent } from "@/lib/types"

export function ClientsStrip({ content }: { content: HomeContent["clients"] }) {
  return (
    <section aria-label={content.label} className="border-y border-line-subtle">
      <Container className="flex flex-wrap items-center gap-x-10 gap-y-4 py-8">
        <Eyebrow>{content.label}</Eyebrow>
        <ul className="flex flex-wrap gap-x-9 gap-y-3 text-lg font-medium text-fg-muted">
          {content.names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
