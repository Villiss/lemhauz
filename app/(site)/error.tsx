"use client"

import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { DisplayHeading, Hero } from "@/components/ui/section"

// Rendered inside the site layout when a page throws, so header and footer stay usable.
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Server errors already reach Vercel logs; client ones only the browser console until error tracking (e.g. Sentry) is added.
    console.error(error)
  }, [error])

  return (
    <Hero className="min-h-[60vh] justify-center">
      <Eyebrow>Chyba</Eyebrow>
      <DisplayHeading>Niečo sa pokazilo.</DisplayHeading>
      <p className="max-w-[640px] text-xl leading-[1.55]">
        Skúste stránku načítať znova. Ak problém pretrváva, napíšte nám.
      </p>
      <div className="pt-2">
        <Button onClick={reset}>Skúsiť znova</Button>
      </div>
    </Hero>
  )
}
