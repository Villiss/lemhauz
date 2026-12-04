import { ScrollLink } from "@/components/ScrollLink"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { DisplayHeading, Hero } from "@/components/ui/section"
import type { HomeContent } from "@/lib/types"

export function HeroSection({ content }: { content: HomeContent["hero"] }) {
  return (
    <Hero>
      <Eyebrow>{content.label}</Eyebrow>
      <DisplayHeading className="max-w-[1050px]">{content.title}</DisplayHeading>
      <p className="max-w-[640px] text-xl leading-[1.55]">{content.lead}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button asChild>
          <ScrollLink targetId={content.primaryCta.targetId}>{content.primaryCta.label}</ScrollLink>
        </Button>
        <Button asChild variant="secondary">
          <ScrollLink targetId={content.secondaryCta.targetId}>{content.secondaryCta.label}</ScrollLink>
        </Button>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-fg-muted">
        {content.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </Hero>
  )
}
