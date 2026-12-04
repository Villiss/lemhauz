import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { Section, SectionHeader } from "@/components/ui/section"
import { getProjects } from "@/lib/content"
import type { HomeContent } from "@/lib/types"

// Projects come from Sanity; their drag & drop order in the Studio is the order on the page.
export async function ProjectsSection({ content }: { content: HomeContent["projects"] }) {
  const projects = await getProjects()
  if (projects.length === 0) return null

  return (
    <Section id="projekty" hasDivider>
      <SectionHeader label={content.label} title={content.title} />
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-x-5 gap-y-10">
        {projects.map((project) => (
          <li key={project.id} data-reveal>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
                {/* No `fill`: it positions via an inline style attribute, which our CSP blocks. */}
                <Image
                  src={project.imageUrl}
                  alt={`Ukážka webu ${project.name}`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1200px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="size-full object-cover object-top transition-opacity group-hover:opacity-85"
                />
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="inline-flex items-center gap-1.5 text-xl font-medium text-fg-strong">
                  {project.name}
                  <ArrowUpRight
                    className="size-4 text-fg-muted transition-colors group-hover:text-fg-strong"
                    aria-hidden="true"
                  />
                </h3>
                {project.category && <p className="shrink-0 text-sm text-fg-muted">{project.category}</p>}
              </div>
              <p className="leading-normal">{project.description}</p>
              <span className="sr-only">(otvorí sa v novom okne)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
