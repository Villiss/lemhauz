"use client"

import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

import { consumePendingScroll, scrollToSection } from "@/lib/smoothScroll"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const revealOffsetY = 24

// Mark any element with `data-reveal` to fade it in once when it scrolls into view.
export function SiteMotion() {
  const pathname = usePathname()

  useGSAP(
    () => {
      const pendingTargetId = consumePendingScroll()
      if (pendingTargetId) requestAnimationFrame(() => scrollToSection(pendingTargetId))

      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Only below-the-fold elements: anything already visible was painted by SSR
        // and hiding it now would flash. Opacity only (no visibility), so keyboard focus still works.
        const elements = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((element) => element.getBoundingClientRect().top > window.innerHeight)

        gsap.set(elements, { opacity: 0, y: revealOffsetY })
        ScrollTrigger.batch(elements, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: true }),
        })
      })

      return () => media.revert()
    },
    { dependencies: [pathname], revertOnUpdate: true }
  )

  return null
}
