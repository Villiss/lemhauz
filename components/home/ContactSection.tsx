import { Section, SectionHeader } from "@/components/ui/section"
import { ContactForm } from "@/components/ContactForm"
import { companyData } from "@/lib/data"
import type { HomeContent } from "@/lib/types"

export function ContactSection({ content }: { content: HomeContent["contact"] }) {
  const { email, phone, phoneFormatted } = companyData.contact

  return (
    <Section id="kontakt" hasDivider containerClassName="flex-row flex-wrap gap-14">
      <div className="flex flex-[1_1_380px] flex-col gap-6">
        <SectionHeader
          label={content.label}
          title={content.title}
          lead={content.lead}
          titleClassName="text-[clamp(36px,5vw,60px)] leading-none tracking-[-0.04em]"
          className="gap-6"
        />
        <ul className="flex flex-col gap-3 pt-2 text-xl text-fg-strong">
          <li>
            <a href={`mailto:${email}`} className="transition-colors hover:text-fg">{email}</a>
          </li>
          <li>
            <a href={`tel:${phoneFormatted}`} className="transition-colors hover:text-fg">{phone}</a>
          </li>
        </ul>
      </div>
      <div data-reveal className="flex-[1_1_460px]">
        <ContactForm copy={content.form} />
      </div>
    </Section>
  )
}
