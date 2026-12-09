"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { ComponentProps, MouseEvent } from "react"

import { scrollToSection, setPendingScroll } from "@/lib/smoothScroll"

interface ScrollLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  targetId: string
  // Page that owns the section; defaults to the homepage.
  basePath?: string
}

// The href stays a real "<basePath>#id" link (works without JS, new tab, copy link);
// with JS the click smoothly scrolls instead and the URL stays clean.
export function ScrollLink({ targetId, basePath = "/", onClick, ...props }: ScrollLinkProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0
    if (event.defaultPrevented || isModifiedClick) return

    event.preventDefault()
    if (pathname === basePath && scrollToSection(targetId)) return

    setPendingScroll(targetId)
    router.push(basePath)
  }

  return <Link href={`${basePath}#${targetId}`} scroll={false} onClick={handleClick} {...props} />
}
