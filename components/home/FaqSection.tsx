import { Section, SectionHeader } from "@/components/ui/section"
import { getFaqItems } from "@/lib/content"
import type { HomeContent } from "@/lib/types"

export async function FaqSection({ content }: { content: HomeContent["faq"] }) {
  const faqItems = await getFaqItems()
  if (faqItems.length === 0) return null

  return (
    <Section hasDivider containerClassName="flex-row flex-wrap gap-14">
      <SectionHeader label={content.label} title={content.title} className="flex-[1_1_320px]" />
      <ul className="flex flex-[2_1_520px] flex-col border-b border-line">
        {faqItems.map((item) => (
          <li key={item.title} className="flex flex-col gap-2 border-t border-line py-6" data-reveal>
            <h3 className="text-[19px] font-medium text-fg-strong">{item.title}</h3>
            <p className="leading-[1.55]">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
