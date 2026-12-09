"use client"

import { useActionState, useState } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { applicationLinkKinds, applicationStatuses, type ApplicationLinkKind, type ApplicationStatus } from "@lemhauz/db/enums"
import { Button } from "@lemhauz/ui/button"
import { fieldClassName, Input } from "@lemhauz/ui/input"
import { Textarea } from "@lemhauz/ui/textarea"
import { cn } from "@lemhauz/ui/cn"

import type { ApplicationFormState } from "../actions"

interface LinkDraft {
  key: string
  kind: ApplicationLinkKind
  url: string
  label: string
}

export interface ApplicationFormValues {
  name: string
  description: string
  status: ApplicationStatus
  links: Omit<LinkDraft, "key">[]
}

interface ApplicationFormProps {
  action: (state: ApplicationFormState, formData: FormData) => Promise<ApplicationFormState>
  initialValues?: ApplicationFormValues
  submitLabel: string
  cancelHref: string
}

const emptyValues: ApplicationFormValues = { name: "", description: "", status: "development", links: [] }
const selectClassName = cn(fieldClassName, "h-12 appearance-none")

export function ApplicationForm({ action, initialValues = emptyValues, submitLabel, cancelHref }: ApplicationFormProps) {
  const t = useTranslations("applications")
  const [state, formAction, isPending] = useActionState(action, { status: "idle" })
  const [links, setLinks] = useState<LinkDraft[]>(() =>
    initialValues.links.map((link) => ({ ...link, key: crypto.randomUUID() }))
  )

  const errors = state.status === "error" ? state.fieldErrors : {}
  const errorText = (field: string) => (errors[field] ? t(`errors.${errors[field]}` as "errors.generic") : undefined)

  const updateLink = (key: string, patch: Partial<LinkDraft>) =>
    setLinks((current) => current.map((link) => (link.key === key ? { ...link, ...patch } : link)))

  return (
    // Inputs are uncontrolled (defaultValue) so a failed submit keeps what the user typed.
    <form action={formAction} className="flex max-w-2xl flex-col gap-6">
      <Field id="name" label={t("fields.name")} error={errorText("name")}>
        <Input id="name" name="name" defaultValue={initialValues.name} required maxLength={80} autoFocus />
      </Field>

      <Field id="description" label={t("fields.description")} hint={t("fields.descriptionHint")} error={errorText("description")}>
        <Textarea id="description" name="description" defaultValue={initialValues.description} rows={4} maxLength={2000} />
      </Field>

      <Field id="status" label={t("fields.status")} error={errorText("status")}>
        <select id="status" name="status" defaultValue={initialValues.status} className={selectClassName}>
          {applicationStatuses.map((status) => (
            <option key={status} value={status}>
              {t(`statuses.${status}`)}
            </option>
          ))}
        </select>
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="pb-2 text-sm text-fg">{t("fields.links")}</legend>
        <input type="hidden" name="links" value={JSON.stringify(links.map(({ key: _key, ...link }) => link))} />
        {links.map((link, index) => (
          <div key={link.key} className="flex flex-col gap-2 rounded-xl border border-line p-4 sm:flex-row sm:items-start">
            <select
              aria-label={t("fields.linkKind")}
              value={link.kind}
              onChange={(event) => updateLink(link.key, { kind: event.target.value as ApplicationLinkKind })}
              className={cn(selectClassName, "sm:w-48")}
            >
              {applicationLinkKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {t(`linkKinds.${kind}`)}
                </option>
              ))}
            </select>
            <div className="flex flex-1 flex-col gap-2">
              <Input
                aria-label={t("fields.linkUrl")}
                placeholder={t("fields.linkUrl")}
                type="url"
                inputMode="url"
                value={link.url}
                onChange={(event) => updateLink(link.key, { url: event.target.value })}
                aria-invalid={Boolean(errors[`links.${index}.url`])}
              />
              {errors[`links.${index}.url`] && (
                <p className="text-sm text-fg-strong">{errorText(`links.${index}.url`)}</p>
              )}
              <Input
                aria-label={t("fields.linkLabel")}
                placeholder={t("fields.linkLabel")}
                value={link.label}
                maxLength={80}
                onChange={(event) => updateLink(link.key, { label: event.target.value })}
              />
            </div>
            <button
              type="button"
              onClick={() => setLinks((current) => current.filter((item) => item.key !== link.key))}
              className="min-h-11 self-start px-2 text-sm text-fg underline underline-offset-4 hover:text-fg-strong"
            >
              {t("fields.removeLink")}
            </button>
          </div>
        ))}
        {errorText("links") && <p className="text-sm text-fg-strong">{errorText("links")}</p>}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={() => setLinks((current) => [...current, { key: crypto.randomUUID(), kind: "production", url: "", label: "" }])}
        >
          {t("fields.addLink")}
        </Button>
      </fieldset>

      {state.status === "error" && state.formError && (
        <p role="alert" className="rounded-xl border border-fg-strong px-4 py-3 text-fg-strong">
          {t(`errors.${state.formError}` as "errors.generic")}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" size="md" disabled={isPending}>
          {isPending ? t("saving") : submitLabel}
        </Button>
        <Link href={cancelHref} className="text-sm text-fg underline underline-offset-4 hover:text-fg-strong">
          {t("cancel")}
        </Link>
      </div>
    </form>
  )
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-fg">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-sm text-fg-muted">{hint}</p>}
      {error && (
        <p role="alert" className="text-sm text-fg-strong">
          {error}
        </p>
      )}
    </div>
  )
}
