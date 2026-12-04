import * as React from "react"

import { cn } from "@/lib/utils"
import { Eyebrow } from "@/components/ui/eyebrow"

type Tone = "dark" | "light"

function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-container px-6", className)}
      {...props}
    />
  )
}

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: Tone
  hasDivider?: boolean
  containerClassName?: string
}

function Section({
  tone = "dark",
  hasDivider = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        hasDivider && "border-t border-line-subtle",
        tone === "light" &&
          "bg-light-band text-ink [--focus-color:theme(colors.ink.DEFAULT)]",
        className
      )}
      {...props}
    >
      <Container
        className={cn(
          "flex flex-col gap-12 py-20 md:py-[120px]",
          containerClassName
        )}
      >
        {children}
      </Container>
    </section>
  )
}

// Opening block of a page: no divider, tighter bottom spacing than a regular Section.
function Hero({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section {...props}>
      <Container className={cn("flex flex-col gap-8 pb-[88px] pt-20 md:pt-28", className)}>
        {children}
      </Container>
    </section>
  )
}

function DisplayHeading({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-display text-[clamp(44px,7vw,88px)] font-semibold leading-[0.98] tracking-[-0.035em] text-fg-strong",
        className
      )}
      {...props}
    />
  )
}

interface SectionHeaderProps {
  label?: string
  title: string
  lead?: string
  tone?: Tone
  titleClassName?: string
  className?: string
}

function SectionHeader({
  label,
  title,
  lead,
  tone = "dark",
  titleClassName,
  className,
}: SectionHeaderProps) {
  const isLight = tone === "light"

  return (
    <div className={cn("flex flex-col gap-4", className)} data-reveal>
      {label && (
        <Eyebrow className={cn(isLight && "text-ink-subtle")}>{label}</Eyebrow>
      )}
      <h2
        className={cn(
          "max-w-[760px] font-display text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-[-0.025em]",
          isLight ? "text-ink" : "text-fg-strong",
          titleClassName
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "max-w-[640px] text-lg leading-relaxed",
            isLight ? "text-ink-muted" : "text-fg"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  )
}

export { Container, DisplayHeading, Hero, Section, SectionHeader }
