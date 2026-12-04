import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-fg-strong text-ink hover:bg-fg-strong/85",
        secondary:
          "border border-line-strong text-fg-strong hover:border-fg-muted hover:bg-surface",
        // For light surfaces (the featured package card).
        inverse: "bg-ink text-fg-strong hover:bg-ink/85",
      },
      size: {
        sm: "h-11 px-5 text-[15px]",
        md: "h-[52px] px-6 text-base",
        lg: "h-14 px-7 text-[17px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
