"use client"

import { cloneElement, useState, type ReactElement } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useContactPackage } from "@/components/ContactPackageContext"
import { Analytics } from "@/lib/analytics"
import { companyData } from "@/lib/data"
import { cn } from "@/lib/utils"
import {
  contactPackageIds,
  contactPackageLabels,
  contactSchema,
  type ContactFormData,
} from "@/lib/contactSchema"
import type { HomeContent } from "@/lib/types"

// The package lives in ContactPackageContext (CTAs outside the form can change it), not in react-hook-form.
const fieldsSchema = contactSchema.omit({ packageId: true })
type ContactFieldsData = Omit<ContactFormData, "packageId">

type FormStatus = "idle" | "loading" | "success" | "error"

interface ContactFormProps {
  copy: HomeContent["contact"]["form"]
  className?: string
}


export function ContactForm({ copy, className }: ContactFormProps) {
  const [selectedPackageId, setSelectedPackageId] = useContactPackage()
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFieldsData>({
    resolver: zodResolver(fieldsSchema),
    mode: "onTouched",
  })

  const onSubmit = async (fields: ContactFieldsData) => {
    setStatus("loading")
    setErrorMessage("")
    Analytics.contactForm.submitted(selectedPackageId)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, packageId: selectedPackageId }),
      })
      const result = await response.json()

      if (!response.ok) {
        setStatus("error")
        setErrorMessage(result.error || "Nastala neočakávaná chyba")
        Analytics.contactForm.error("server")
        return
      }

      setStatus("success")
      reset()
      Analytics.contactForm.success(selectedPackageId)
    } catch {
      setStatus("error")
      setErrorMessage("Nastala chyba pri odosielaní. Skúste to znova.")
      Analytics.contactForm.error("network")
    }
  }

  const isLoading = status === "loading"
  const cardClassName = cn(
    "flex flex-col gap-5 rounded-[20px] border border-line bg-surface p-6 sm:p-8",
    className
  )

  if (status === "success") {
    return (
      <div role="status" className={cn(cardClassName, "justify-center")}>
        <p className="text-2xl font-semibold tracking-[-0.02em] text-fg-strong">Správa odoslaná!</p>
        <p className="leading-relaxed">Ďakujeme za vašu správu. Ozveme sa vám čo najskôr.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cardClassName}>
      {/* Honeypot – skryté pre človeka, boty toto pole zvyknú vyplniť */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="company">Spoločnosť</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <fieldset className="flex flex-col gap-3" disabled={isLoading}>
        <legend className="pb-3 text-sm text-fg">{copy.packageLegend}</legend>
        <div className="flex flex-wrap gap-2">
          {contactPackageIds.map((packageId) => {
            const isSelected = packageId === selectedPackageId
            return (
              <label
                key={packageId}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-[18px] text-[15px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-fg-strong",
                  isSelected
                    ? "bg-fg-strong font-medium text-ink"
                    : "border border-line-strong text-fg-strong hover:border-fg-muted"
                )}
              >
                <input
                  type="radio"
                  name="packageId"
                  value={packageId}
                  checked={isSelected}
                  onChange={() => setSelectedPackageId(packageId)}
                  className="m-0 accent-ink focus-visible:outline-none"
                />
                {contactPackageLabels[packageId]}
              </label>
            )
          })}
        </div>
      </fieldset>

      <FormField id="contact-name" label={copy.nameLabel} error={errors.name?.message}>
        <Input type="text" autoComplete="name" disabled={isLoading} {...register("name")} />
      </FormField>

      <FormField id="contact-reach" label={copy.contactLabel} error={errors.contact?.message}>
        <Input type="text" autoComplete="email" disabled={isLoading} {...register("contact")} />
      </FormField>

      <FormField id="contact-message" label={copy.messageLabel} error={errors.message?.message}>
        <Textarea rows={3} disabled={isLoading} {...register("message")} />
      </FormField>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-fg-strong px-4 py-3 text-fg-strong">
          {errorMessage}
        </p>
      )}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Odosielam…
          </>
        ) : (
          copy.submit
        )}
      </Button>
      <p className="text-center text-[13px] text-fg-muted">
        {copy.note}{" "}
        <Link href={companyData.privacyPolicy.href} className="underline underline-offset-4 hover:text-fg-strong">
          {companyData.privacyPolicy.label}
        </Link>
      </p>
    </form>
  )
}

interface FormFieldProps {
  id: string
  label: string
  error?: string
  children: ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }>
}

// Wires label, error text and ARIA attributes to the single control passed as children.
function FormField({ id, label, error, children }: FormFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-fg">
        {label}
      </label>
      {cloneElement(children, {
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="text-sm text-fg-strong">
          {error}
        </p>
      )}
    </div>
  )
}
