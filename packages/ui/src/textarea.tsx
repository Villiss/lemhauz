import * as React from "react"

import { cn } from "./cn"
import { fieldClassName } from "./input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClassName, "resize-y py-3", className)}
      {...props}
    />
  )
}

export { Textarea }
