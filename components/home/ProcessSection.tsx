import { Section, SectionHeader } from "@/components/ui/section"
import { StepList } from "@/components/ui/step-list"
import type { HomeContent } from "@/lib/types"

export function ProcessSection({ content }: { content: HomeContent["process"] }) {
  return (
    <Section id="postup">
      <SectionHeader label={content.label} title={content.title} />
      <StepList steps={content.steps} />
    </Section>
  )
}
