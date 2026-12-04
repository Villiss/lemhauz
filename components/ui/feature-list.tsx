import type { TextItem } from "@/lib/types"

interface FeatureListProps {
  items: readonly TextItem[]
  // h2 when the list sits directly under the page h1, h3 under a section heading.
  headingLevel?: "h2" | "h3"
}

// Short title + text pairs with a top rule ("Prečo my", app features).
function FeatureList({ items, headingLevel: Heading = "h3" }: FeatureListProps) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-8 gap-y-10">
      {items.map((item) => (
        <li key={item.title} className="flex flex-col gap-3 border-t border-line-strong pt-6" data-reveal>
          <Heading className="text-[21px] font-medium text-fg-strong">{item.title}</Heading>
          <p className="max-w-[60ch] leading-relaxed">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

export { FeatureList }
