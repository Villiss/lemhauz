import { unstable_cache } from "next/cache"

import { sanityClient } from "@/lib/sanity/client"
import { dataset, projectId } from "@/lib/sanity/env"
import { urlFor } from "@/lib/sanity/image"
import { localFaqItems, localProjects, localTestimonials } from "@/lib/localContent"
import { FAQ_ITEMS_QUERY, PROJECTS_QUERY, TESTIMONIALS_QUERY } from "@/lib/sanity/queries"
import type { Project, Testimonial, TextItem } from "@/lib/types"
import type { FAQ_ITEMS_QUERY_RESULT, PROJECTS_QUERY_RESULT, TESTIMONIALS_QUERY_RESULT } from "@/sanity.types"

// Repository for everything edited in Sanity. Components get plain domain data and never see Sanity types.

/**
 * Cached, fail-soft Sanity list.
 * - Until Sanity is configured it returns the local content (lib/localContent.ts).
 * - Cache tag = document type; the Sanity webhook (app/api/revalidate) invalidates it on publish.
 * - unstable_cache instead of fetch caching: the root layout is force-dynamic (CSP nonce),
 *   which would otherwise make every Sanity request uncached.
 * - A Sanity outage must not take the page down — the section just hides.
 */
function createContentList<Document, Item>(
  documentType: string,
  query: string,
  toItem: (document: Document) => Item,
  localItems: Item[]
) {
  const fetchDocuments = unstable_cache(
    async () => (sanityClient ? sanityClient.fetch<Document[]>(query) : []),
    // projectId/dataset in the key: a cache entry from another (or no) project must never be served.
    ["sanity", projectId, dataset, documentType],
    // Hourly fallback in case a webhook is ever missed.
    { tags: [documentType], revalidate: 3600 }
  )

  return async function getItems(): Promise<Item[]> {
    if (!sanityClient) return localItems

    try {
      return (await fetchDocuments()).map(toItem)
    } catch (error) {
      console.error(`Načítanie obsahu „${documentType}" zo Sanity zlyhalo:`, error)
      return []
    }
  }
}

// The 16:10 project cards; the editor's hotspot decides what stays in frame.
const projectImageSize = { width: 1600, height: 1000 }

export const getProjects = createContentList(
  "project",
  PROJECTS_QUERY,
  (document: PROJECTS_QUERY_RESULT[number]): Project => ({
    id: document._id,
    name: document.name,
    description: document.description,
    url: document.url,
    category: document.category ?? undefined,
    imageUrl: urlFor(document.image)
      .width(projectImageSize.width)
      .height(projectImageSize.height)
      .fit("crop")
      .auto("format")
      .url(),
  }),
  localProjects
)

export const getTestimonials = createContentList(
  "testimonial",
  TESTIMONIALS_QUERY,
  (document: TESTIMONIALS_QUERY_RESULT[number]): Testimonial => ({
    id: document._id,
    quote: document.quote,
    name: document.name,
    company: document.company ?? undefined,
  }),
  localTestimonials
)

export const getFaqItems = createContentList(
  "faqItem",
  FAQ_ITEMS_QUERY,
  (document: FAQ_ITEMS_QUERY_RESULT[number]): TextItem => ({
    title: document.question,
    text: document.answer,
  }),
  localFaqItems
)
