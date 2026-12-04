import * as React from "react"

import { cn } from "@/lib/utils"

// Shared with Textarea so every form field looks the same.
export const fieldClassName =
  "w-full rounded-xl border border-line-strong bg-bg px-4 text-base text-fg-strong transition-colors placeholder:text-fg-muted hover:border-fg-muted focus-visible:border-fg-strong disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-fg-strong"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldClassName, "h-12", className)}
      {...props}
    />
  )
}

export { Input }
