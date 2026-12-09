import { z } from "zod"
import { applicationLinkKinds, applicationStatuses } from "@lemhauz/db/enums"

// Validation messages are translation keys (applications.errors.*); the UI translates them.
export const applicationLinkSchema = z.object({
  kind: z.enum(applicationLinkKinds),
  url: z.string().trim().url("invalidUrl").refine((value) => /^https?:\/\//.test(value), "invalidUrl"),
  label: z.string().trim().max(80, "labelTooLong").optional().transform((value) => value || undefined),
})

export const applicationInputSchema = z.object({
  name: z.string().trim().min(2, "nameTooShort").max(80, "nameTooLong"),
  description: z
    .string()
    .trim()
    .max(2000, "descriptionTooLong")
    .optional()
    .transform((value) => value || undefined),
  status: z.enum(applicationStatuses),
  links: z.array(applicationLinkSchema).max(20, "tooManyLinks"),
})

export type ApplicationInput = z.infer<typeof applicationInputSchema>
export type ApplicationLinkInput = z.infer<typeof applicationLinkSchema>

/** "Speedy Fridge 2.0" → "speedy-fridge-2-0" (ASCII only, diacritics stripped). */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
}
