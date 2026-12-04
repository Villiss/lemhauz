import { FeatureList } from "@/components/ui/feature-list"
import { Section, SectionHeader } from "@/components/ui/section"
import type { HomeContent } from "@/lib/types"

export function WhyUsSection({ content }: { content: HomeContent["whyUs"] }) {
  return (
    <Section hasDivider>
      <SectionHeader label={content.label} title={content.title} />
      <FeatureList items={content.items} />
    </Section>
  )
}
