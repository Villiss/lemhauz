import "server-only"

import { randomUUID } from "node:crypto"
import { asc, desc, eq, like, or } from "drizzle-orm"
import { getDb, schema, type ApplicationLinkKind, type ApplicationStatus } from "@lemhauz/db"

import { deletePrefix } from "@/lib/storage"
import { slugify, type ApplicationInput } from "../domain/application"
import { applicationStoragePrefix } from "../domain/version"

// Data access for applications. Callers authorize first (see actions.ts / pages); this layer returns DTOs only.

export interface ApplicationListItem {
  id: string
  slug: string
  name: string
  description: string | null
  status: ApplicationStatus
  updatedAt: Date
}

export interface ApplicationLinkDto {
  id: string
  kind: ApplicationLinkKind
  label: string | null
  url: string
}

export interface ApplicationDetail extends ApplicationListItem {
  links: ApplicationLinkDto[]
}

const listColumns = {
  id: schema.application.id,
  slug: schema.application.slug,
  name: schema.application.name,
  description: schema.application.description,
  status: schema.application.status,
  updatedAt: schema.application.updatedAt,
}

export async function listApplications(): Promise<ApplicationListItem[]> {
  return getDb().select(listColumns).from(schema.application).orderBy(desc(schema.application.updatedAt))
}

export async function getApplicationBySlug(slug: string): Promise<ApplicationDetail | null> {
  const db = getDb()
  const [found] = await db.select(listColumns).from(schema.application).where(eq(schema.application.slug, slug)).limit(1)
  if (!found) return null

  const links = await db
    .select({
      id: schema.applicationLink.id,
      kind: schema.applicationLink.kind,
      label: schema.applicationLink.label,
      url: schema.applicationLink.url,
    })
    .from(schema.applicationLink)
    .where(eq(schema.applicationLink.applicationId, found.id))
    .orderBy(asc(schema.applicationLink.sortOrder))

  return { ...found, links }
}

// "speedyfridge" taken → "speedyfridge-2", "-3"…
async function uniqueSlug(name: string, excludeId?: string): Promise<string> {
  const base = slugify(name) || "app"
  const taken = await getDb()
    .select({ id: schema.application.id, slug: schema.application.slug })
    .from(schema.application)
    .where(or(eq(schema.application.slug, base), like(schema.application.slug, `${base}-%`)))
  const takenSlugs = new Set(taken.filter((row) => row.id !== excludeId).map((row) => row.slug))

  if (!takenSlugs.has(base)) return base
  let suffix = 2
  while (takenSlugs.has(`${base}-${suffix}`)) suffix += 1
  return `${base}-${suffix}`
}

function toLinkRows(applicationId: string, links: ApplicationInput["links"]) {
  return links.map((link, index) => ({
    id: randomUUID(),
    applicationId,
    kind: link.kind,
    url: link.url,
    label: link.label ?? null,
    sortOrder: index,
  }))
}

export async function createApplication(input: ApplicationInput, createdById: string): Promise<{ slug: string }> {
  const id = randomUUID()
  const slug = await uniqueSlug(input.name)

  await getDb().transaction(async (tx) => {
    await tx.insert(schema.application).values({
      id,
      slug,
      name: input.name,
      description: input.description ?? null,
      status: input.status,
      createdById,
    })
    if (input.links.length > 0) await tx.insert(schema.applicationLink).values(toLinkRows(id, input.links))
  })

  return { slug }
}

export async function updateApplication(id: string, input: ApplicationInput): Promise<{ slug: string } | null> {
  const db = getDb()
  const [existing] = await db
    .select({ name: schema.application.name, slug: schema.application.slug })
    .from(schema.application)
    .where(eq(schema.application.id, id))
    .limit(1)
  if (!existing) return null

  // Keep the URL stable unless the name actually changed.
  const slug = existing.name === input.name ? existing.slug : await uniqueSlug(input.name, id)

  await db.transaction(async (tx) => {
    await tx
      .update(schema.application)
      .set({ slug, name: input.name, description: input.description ?? null, status: input.status })
      .where(eq(schema.application.id, id))
    // Links are a small ordered list edited as a whole: replace them.
    await tx.delete(schema.applicationLink).where(eq(schema.applicationLink.applicationId, id))
    if (input.links.length > 0) await tx.insert(schema.applicationLink).values(toLinkRows(id, input.links))
  })

  return { slug }
}

export async function deleteApplication(id: string): Promise<boolean> {
  // Files first (prefix covers every version, including unconfirmed uploads); rows cascade afterwards.
  await deletePrefix(applicationStoragePrefix(id))
  const deleted = await getDb()
    .delete(schema.application)
    .where(eq(schema.application.id, id))
    .returning({ id: schema.application.id })
  return deleted.length > 0
}
