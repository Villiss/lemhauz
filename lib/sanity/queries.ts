import { defineQuery } from "groq"

// All lists follow the drag & drop order in the Studio (orderable-document-list → orderRank).

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(image.asset)] | order(orderRank) {
    _id,
    name,
    description,
    url,
    category,
    image { asset, hotspot, crop }
  }
`)

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(orderRank) {
    _id,
    quote,
    name,
    company
  }
`)

export const FAQ_ITEMS_QUERY = defineQuery(`
  *[_type == "faqItem"] | order(orderRank) {
    _id,
    question,
    answer
  }
`)
