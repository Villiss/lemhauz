import { Section, SectionHeader } from "@/components/ui/section"
import { getProjects } from "@/lib/content"
import { companyData } from "@/lib/data"
import type { HomeContent } from "@/lib/types"

export async function AboutSection({ content }: { content: HomeContent["about"] }) {
  // Counted from the live project list, so the number can't drift from the portfolio.
  const projects = await getProjects()
  const stats = [
    ...(projects.length > 0 ? [{ value: String(projects.length), label: content.projectsLabel }] : []),
    { value: String(companyData.founded), label: content.foundedLabel },
  ]

  return (
    <Section id="onas" hasDivider containerClassName="lg:flex-row lg:items-end lg:justify-between">
      <SectionHeader label={content.label} title={content.title} className="lg:max-w-[560px]" />
      <div className="flex flex-col gap-8 lg:max-w-[520px]" data-reveal>
        <p className="text-lg leading-relaxed">{content.text}</p>
        <dl className="flex flex-wrap gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-fg-muted">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-[-0.03em] text-fg-strong">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
