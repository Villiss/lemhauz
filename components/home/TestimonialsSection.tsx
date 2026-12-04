import { Section, SectionHeader } from "@/components/ui/section"
import { getTestimonials } from "@/lib/content"
import type { HomeContent } from "@/lib/types"

export async function TestimonialsSection({ content }: { content: HomeContent["testimonials"] }) {
  const testimonials = await getTestimonials()
  if (testimonials.length === 0) return null

  return (
    <Section tone="light">
      <SectionHeader tone="light" label={content.label} title={content.title} />
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
        {testimonials.map((item) => (
          <li key={item.id} className="flex" data-reveal>
            <figure className="flex w-full flex-col gap-6 rounded-2xl bg-light-card p-8">
              <blockquote className="text-xl font-medium leading-[1.45]">„{item.quote}“</blockquote>
              <figcaption className="mt-auto flex flex-col gap-0.5">
                <span className="text-[15px] font-medium">{item.name}</span>
                {item.company && <span className="text-sm text-ink-muted">{item.company}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
