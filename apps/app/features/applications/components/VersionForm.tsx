"use client"

import { useActionState, useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { applicationPlatforms } from "@lemhauz/db/enums"
import { Button } from "@lemhauz/ui/button"
import { cn } from "@lemhauz/ui/cn"
import { fieldClassName, Input } from "@lemhauz/ui/input"
import { Textarea } from "@lemhauz/ui/textarea"

import type { VersionFormState } from "../version-actions"

interface VersionFormProps {
  action: (state: VersionFormState, formData: FormData) => Promise<VersionFormState>
}

export function VersionForm({ action }: VersionFormProps) {
  const t = useTranslations("versions")
  const [state, formAction, isPending] = useActionState(action, { status: "idle" })
  const formRef = useRef<HTMLFormElement>(null)

  // Clear the form after a successful add so the next version can be entered right away.
  useEffect(() => {
    if (state.status === "created") formRef.current?.reset()
  }, [state])

  const fieldErrors = state.status === "error" ? state.fieldErrors : {}
  const errorText = (field: string) =>
    fieldErrors[field] ? t(`errors.${fieldErrors[field]}` as "errors.generic") : undefined

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-4 rounded-2xl border border-line p-5">
      <h3 className="text-base font-medium text-fg-strong">{t("addTitle")}</h3>
      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <div className="flex flex-col gap-2">
          <label htmlFor="version" className="text-sm text-fg">
            {t("fields.version")}
          </label>
          <Input
            id="version"
            name="version"
            required
            maxLength={40}
            placeholder={t("fields.versionHint")}
            aria-invalid={Boolean(errorText("version"))}
            aria-describedby={errorText("version") ? "version-error" : undefined}
          />
          {errorText("version") && (
            <p id="version-error" role="alert" className="text-sm text-fg-strong">
              {errorText("version")}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="platform" className="text-sm text-fg">
            {t("fields.platform")}
          </label>
          <select id="platform" name="platform" className={cn(fieldClassName, "h-12 appearance-none")}>
            {applicationPlatforms.map((platform) => (
              <option key={platform} value={platform}>
                {t(`platforms.${platform}`)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="notes" className="text-sm text-fg">
          {t("fields.notes")}
        </label>
        <Textarea id="notes" name="notes" rows={2} maxLength={2000} />
        {errorText("notes") && <p className="text-sm text-fg-strong">{errorText("notes")}</p>}
      </div>
      <Button type="submit" size="sm" disabled={isPending} className="self-start">
        {isPending ? t("adding") : t("add")}
      </Button>
    </form>
  )
}
