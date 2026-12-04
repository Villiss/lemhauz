import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { relayLocales, type RelayLocale } from "../i18n"
import type { RelayPhotoAsset } from "../config"

// The brand baton from the RELAY logo. Decorative.
export function RelayBaton({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 40" className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="3" width="168" height="34" rx="3" fill="#C5F58B" />
      <ellipse cx="169" cy="20" rx="6" ry="17" fill="#E0FFB5" />
      <path d="M16 8 L154 8" stroke="#E0FFB5" strokeWidth="1.5" />
      <path d="M15 32 L154 32" stroke="#91BC5D" strokeWidth="1.5" />
    </svg>
  )
}

export function RelayWordmark({ className }: { className?: string }) {
  return <span className={cn("font-condensed text-2xl font-bold uppercase tracking-wide text-relay-accent", className)}>RELAY.</span>
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center px-6 font-condensed text-lg font-semibold uppercase tracking-wider transition-colors"

export const relayButtonStyles = {
  primary: cn(buttonBase, "bg-relay-accent text-relay-bg hover:bg-relay-text"),
  secondary: cn(buttonBase, "border border-relay-border text-relay-text hover:border-relay-accent hover:text-relay-accent"),
}

export function RelayContainer({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8", className)}>{children}</div>
}

export function RelayHeading({ lines, accentLast = true, as: Tag = "h2", className }: {
  lines: string[]
  accentLast?: boolean
  as?: "h1" | "h2"
  className?: string
}) {
  return (
    // leading after className: tailwind-merge drops line-height when a font-size class follows it.
    <Tag className={cn("font-condensed font-bold uppercase tracking-tight text-relay-text", className, "leading-[0.9]")}>
      {lines.map((line, index) => (
        <span
          key={line}
          className={cn("block", accentLast && lines.length > 1 && index === lines.length - 1 && "text-relay-accent")}
        >
          {line}
        </span>
      ))}
    </Tag>
  )
}

// Licensed photo when configured, otherwise a quiet baton-pattern panel (never a stock stand-in).
export function RelayPhoto({ photo, alt, sizes, className, imageClassName, isPriority = false }: {
  photo?: RelayPhotoAsset
  alt: string
  sizes: string
  className?: string
  // Focal point for the crop, e.g. "object-bottom".
  imageClassName?: string
  isPriority?: boolean
}) {
  return (
    <div className={cn("relative overflow-hidden bg-relay-surface", className)}>
      {photo ? (
        <Image
          src={photo.src}
          alt={alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={isPriority}
          className={cn("size-full object-cover", imageClassName)}
        />
      ) : (
        <svg className="size-full" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
          <defs>
            <pattern id="relay-stripes" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
              <rect width="28" height="2" fill="#343C34" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#relay-stripes)" />
        </svg>
      )}
    </div>
  )
}

export function RelayLanguageSwitch({ locale, label, className }: { locale: RelayLocale; label: string; className?: string }) {
  return (
    <nav aria-label={label} className={cn("flex items-center gap-1 font-condensed text-base uppercase tracking-wider", className)}>
      {(Object.keys(relayLocales) as RelayLocale[]).map((code) => {
        const isCurrent = code === locale
        return (
          <Link
            key={code}
            href={relayLocales[code].path}
            hrefLang={relayLocales[code].htmlLang}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center",
              isCurrent ? "text-relay-accent" : "text-relay-muted hover:text-relay-text"
            )}
          >
            {relayLocales[code].label}
          </Link>
        )
      })}
    </nav>
  )
}

// Real link only when a store URL is configured; otherwise an honest "coming soon" state.
export function StoreBadge({ href, prefix, store, comingSoon }: { href?: string; prefix: string; store: string; comingSoon: string }) {
  const content = (
    <>
      <span className="text-xs uppercase tracking-wider text-relay-muted">{href ? prefix : comingSoon}</span>
      <span className="font-condensed text-xl font-semibold uppercase tracking-wide">{store}</span>
    </>
  )
  const className = "flex min-h-14 min-w-44 flex-col justify-center border border-relay-border px-5 py-2 text-relay-text"

  if (!href) return <div className={cn(className, "opacity-70")}>{content}</div>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(className, "hover:border-relay-accent")}>
      {content}
    </a>
  )
}
