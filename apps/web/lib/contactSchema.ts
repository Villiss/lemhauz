import * as z from "zod"

// Shared by ContactForm (client) and /api/send-email (server) — one definition of a valid inquiry.

export const contactPackageIds = ["complete", "identity", "digital", "undecided"] as const

export type ContactPackageId = (typeof contactPackageIds)[number]

export const defaultContactPackageId: ContactPackageId = "complete"

export const contactPackageLabels: Record<ContactPackageId, string> = {
  complete: "Kompletný balík",
  identity: "Firemná identita",
  digital: "Web alebo aplikácia",
  undecided: "Ešte neviem",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[\d\s()/-]+$/
const minPhoneDigits = 9

export const isEmail = (value: string) => emailPattern.test(value)

const isPhone = (value: string) =>
  phonePattern.test(value) && value.replace(/\D/g, "").length >= minPhoneDigits

export const contactSchema = z.object({
  packageId: z.enum(contactPackageIds, { errorMap: () => ({ message: "Vyberte, s čím vám môžeme pomôcť" }) }),
  name: z.string().trim().min(2, "Meno musí mať aspoň 2 znaky").max(100, "Meno je príliš dlhé"),
  contact: z
    .string()
    .trim()
    .min(1, "Zadajte email alebo telefón")
    .refine((value) => isEmail(value) || isPhone(value), "Zadajte platný email alebo telefónne číslo"),
  message: z.string().trim().max(2000, "Správa je príliš dlhá").optional(),
  // Honeypot – a human never fills it in, bots usually do.
  company: z.string().max(0).optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
