import * as React from "react"

import { cn } from "@/lib/utils"

// Small muted label above headings and inside cards ("Projekty", "Značka").
function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-sm font-medium text-fg-muted",
        className
      )}
      {...props}
    />
  )
}

export { Eyebrow }
