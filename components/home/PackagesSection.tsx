import { Eyebrow } from "@/components/ui/eyebrow"
import { Section, SectionHeader } from "@/components/ui/section"
import { PackageCta } from "@/components/home/PackageCta"
import { ScrollLink } from "@/components/ScrollLink"
import { cn } from "@/lib/utils"
import type { HomeContent, ServicePackage } from "@/lib/types"

export function PackagesSection({ content }: { content: HomeContent["packages"] }) {
  return (
    <Section id="sluzby">
      <SectionHeader label={content.label} title={content.title} lead={content.lead} />
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
        {content.items.map((item) => (
          <li key={item.id} className="flex" data-reveal>
            <PackageCard item={item} />
          </li>
        ))}
      </ul>
      <p className="text-[15px] text-fg-muted">
        {content.helpText}{" "}
        <ScrollLink targetId={content.helpLink.targetId} className="text-fg-strong underline underline-offset-4 hover:text-fg">
          {content.helpLink.label}
        </ScrollLink>
      </p>
    </Section>
  )
}

function PackageCard({ item }: { item: ServicePackage }) {
  const isFeatured = Boolean(item.isFeatured)

  return (
    <article
      className={cn(
        "flex w-full flex-col gap-5 rounded-[20px] p-7 sm:p-9",
        isFeatured
          ? "bg-fg-strong text-ink [--focus-color:theme(colors.ink.DEFAULT)]"
          : "border border-line bg-surface text-fg-strong"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Eyebrow className={cn(isFeatured && "text-ink-muted")}>{item.label}</Eyebrow>
        {item.badge && (
          <span className="rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-fg-strong">
            {item.badge}
          </span>
        )}
      </div>
      <h3 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em]">{item.title}</h3>
      <p className={cn("leading-relaxed", isFeatured ? "text-ink-soft" : "text-fg")}>{item.audience}</p>
      <ul className={cn("flex grow flex-col border-t", isFeatured ? "border-light-line" : "border-line")}>
        {item.features.map((feature) => (
          <li
            key={feature}
            className={cn("border-b py-[13px] text-[15px]", isFeatured ? "border-light-line" : "border-line")}
          >
            {feature}
          </li>
        ))}
      </ul>
      <PackageCta packageId={item.id} variant={isFeatured ? "inverse" : "secondary"}>
        {item.cta}
      </PackageCta>
    </article>
  )
}
