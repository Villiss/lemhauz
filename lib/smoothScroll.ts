import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

gsap.registerPlugin(ScrollToPlugin)

const minDuration = 0.6
const maxDuration = 1.2
// Seconds per 1000px of travel, clamped above — long jumps stay snappy, short ones don't feel abrupt.
const durationPerThousandPx = 0.35

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Scrolls to the section with this id without touching the URL. Returns false if it isn't on the page. */
export function scrollToSection(targetId: string): boolean {
  const target = document.getElementById(targetId)
  if (!target) return false

  // Keyboard and screen-reader users continue from the section they jumped to.
  const focusTarget = () => {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
    target.focus({ preventScroll: true })
  }

  if (prefersReducedMotion()) {
    target.scrollIntoView()
    focusTarget()
    return true
  }

  const distance = Math.abs(target.getBoundingClientRect().top)
  const duration = gsap.utils.clamp(minDuration, maxDuration, (distance / 1000) * durationPerThousandPx)

  gsap.to(window, {
    duration,
    ease: "power3.inOut",
    scrollTo: { y: target, autoKill: true },
    onComplete: focusTarget,
  })
  return true
}

// Set before navigating to the homepage from another page; consumed once the homepage mounts.
let pendingTargetId: string | null = null

export function setPendingScroll(targetId: string) {
  pendingTargetId = targetId
}

export function consumePendingScroll(): string | null {
  const targetId = pendingTargetId
  pendingTargetId = null
  return targetId
}
