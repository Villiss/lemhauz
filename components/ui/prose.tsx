import * as React from "react"

import { cn } from "@/lib/utils"

// Long-form text (legal pages, articles): styles plain h2/p/ul children so pages stay markup-only.
function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "max-w-[68ch] text-lg leading-relaxed",
        "[&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:font-display [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-fg-strong first:[&_h2]:mt-0",
        "[&_p+p]:mt-4 [&_p+ul]:mt-4 [&_ul+p]:mt-4",
        "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6 [&_li]:marker:text-fg-muted",
        "[&_strong]:font-medium [&_strong]:text-fg-strong",
        "[&_a]:text-fg-strong [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-fg",
        className
      )}
      {...props}
    />
  )
}

export { Prose }
