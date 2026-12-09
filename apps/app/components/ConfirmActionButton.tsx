"use client"

import { useTransition } from "react"
import { cn } from "@lemhauz/ui/cn"

interface ConfirmActionButtonProps {
  label: string
  confirmMessage: string
  // A bound Server Action; runs only after the user confirms.
  onConfirm: () => Promise<void>
  className?: string
}

// For irreversible actions (deletes). Reversible actions shouldn't ask — they should offer undo.
export function ConfirmActionButton({ label, confirmMessage, onConfirm, className }: ConfirmActionButtonProps) {
  const [isPending, startTransition] = useTransition()

  const handleClick = () => {
    if (!window.confirm(confirmMessage)) return
    startTransition(() => onConfirm())
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-busy={isPending}
      className={cn(
        "min-h-11 text-sm text-fg-muted underline underline-offset-4 hover:text-fg-strong disabled:opacity-50",
        className
      )}
    >
      {label}
    </button>
  )
}
