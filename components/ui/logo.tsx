import Image from "next/image"

import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
}

// Brand mark (white, for dark backgrounds) + wordmark. Decorative image: the wordmark is the accessible name.
function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/1.png" alt="" width={32} height={32} className="size-8" priority />
      <span className="text-lg font-semibold uppercase tracking-[0.04em] text-fg-strong">Lemhauz</span>
    </span>
  )
}

export { Logo }
