/**
 * One-off import of apps/web/lib/localContent.ts (the site's content before Sanity) — images from ../public.
 * Run from studio/:  npm run import-content
 * Safe to re-run: documents that already exist (matched by a natural key) are skipped.
 */
import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import { getCliClient } from 'sanity/cli'
import { LexoRank } from 'lexorank'

import { localFaqItems, localProjects, localTestimonials } from '../../web/lib/localContent'

const client = getCliClient({ apiVersion: '2026-10-01' })
const publicDir = join(process.cwd(), '..', 'web', 'public')

interface ImportSpec<Seed> {
  type: string
  // Field that identifies an already imported document (GROQ attribute name).
  keyField: string
  key: (seed: Seed) => string
  label: (seed: Seed) => string
  toFields: (seed: Seed) => Promise<Record<string, unknown>>
}

async function importDocuments<Seed>(seeds: Seed[], spec: ImportSpec<Seed>) {
  console.log(`\n${spec.type}`)
  // keyField is a constant from this file, never user input — safe to inline.
  const existingKeys = new Set(await client.fetch<string[]>(`*[_type == $type].${spec.keyField}`, { type: spec.type }))
  // Seed order becomes the initial drag & drop order in the Studio.
  let rank = LexoRank.min()

  for (const seed of seeds) {
    rank = rank.genNext().genNext()
    if (existingKeys.has(spec.key(seed))) {
      console.log(`  – preskakujem (už existuje): ${spec.label(seed)}`)
      continue
    }
    await client.create({ _type: spec.type, ...(await spec.toFields(seed)), orderRank: rank.toString() })
    console.log(`  ✓ ${spec.label(seed)}`)
  }
}

async function importContent() {
  await importDocuments(localProjects, {
    type: 'project',
    keyField: 'url',
    key: (project) => project.url,
    label: (project) => project.name,
    toFields: async (project) => {
      const filename = project.imageUrl.replace(/^\//, '')
      const asset = await client.assets.upload('image', createReadStream(join(publicDir, filename)), { filename })
      return {
        name: project.name,
        description: project.description,
        url: project.url,
        ...(project.category && { category: project.category }),
        image: { _type: 'image', asset: { _type: 'reference', _ref: asset._id } },
      }
    },
  })

  await importDocuments(localTestimonials, {
    type: 'testimonial',
    keyField: 'quote',
    key: (testimonial) => testimonial.quote,
    label: (testimonial) => testimonial.name,
    toFields: async ({ quote, name, company }) => ({ quote, name, ...(company && { company }) }),
  })

  await importDocuments(localFaqItems, {
    type: 'faqItem',
    keyField: 'question',
    key: (item) => item.title,
    label: (item) => item.title,
    toFields: async (item) => ({ question: item.title, answer: item.text }),
  })
}

importContent().catch((error) => {
  console.error(error)
  process.exit(1)
})
