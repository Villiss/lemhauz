"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { canManageApplications } from "@/lib/permissions"
import { requireSession } from "@/lib/session"
import { createApplication, deleteApplication, updateApplication } from "./data/applications"
import { applicationInputSchema, type ApplicationInput } from "./domain/application"

// Server Actions are public endpoints: every action re-checks the session and role itself.

export type ApplicationFormState =
  | { status: "idle" }
  | { status: "error"; fieldErrors: Partial<Record<string, string>>; formError?: string }

const applicationsPath = "/apps"

function parseLinks(raw: FormDataEntryValue | null): unknown {
  try {
    return JSON.parse(typeof raw === "string" ? raw : "[]")
  } catch {
    return null
  }
}

function parseApplicationForm(formData: FormData) {
  return applicationInputSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") ?? undefined,
    status: formData.get("status"),
    links: parseLinks(formData.get("links")),
  })
}

// Flattens zod issues to "field" / "links.0.url" → translation key.
function toFieldErrors(issues: { path: PropertyKey[]; message: string }[]): Partial<Record<string, string>> {
  return Object.fromEntries(issues.map((issue) => [issue.path.join("."), issue.message]))
}

async function requireApplicationManager() {
  const { user } = await requireSession()
  if (!canManageApplications(user.role)) redirect("/")
  return user
}

type Mutation = (input: ApplicationInput) => Promise<{ slug: string } | null>

async function submitApplication(formData: FormData, mutate: Mutation): Promise<ApplicationFormState> {
  const parsed = parseApplicationForm(formData)
  if (!parsed.success) return { status: "error", fieldErrors: toFieldErrors(parsed.error.issues) }

  const result = await mutate(parsed.data)
  if (!result) return { status: "error", fieldErrors: {}, formError: "notFound" }

  revalidatePath(applicationsPath, "layout")
  redirect(`${applicationsPath}/${result.slug}`)
}

export async function createApplicationAction(_: ApplicationFormState, formData: FormData): Promise<ApplicationFormState> {
  const user = await requireApplicationManager()
  return submitApplication(formData, (input) => createApplication(input, user.id))
}

export async function updateApplicationAction(
  applicationId: string,
  _: ApplicationFormState,
  formData: FormData
): Promise<ApplicationFormState> {
  await requireApplicationManager()
  return submitApplication(formData, (input) => updateApplication(applicationId, input))
}

export async function deleteApplicationAction(applicationId: string): Promise<void> {
  await requireApplicationManager()
  await deleteApplication(applicationId)
  revalidatePath(applicationsPath, "layout")
  redirect(applicationsPath)
}
