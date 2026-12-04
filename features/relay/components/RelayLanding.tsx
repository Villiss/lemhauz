import { ScrollLink } from "@/components/ScrollLink"
import { relayConfig, relayPhotos } from "../config"
import { formatMessage, getRelayDictionary, relayLocales, type RelayDictionary, type RelayLocale } from "../i18n"
import {
  RelayBaton,
  RelayContainer,
  RelayHeading,
  RelayLanguageSwitch,
  RelayPhoto,
  RelayWordmark,
  StoreBadge,
  relayButtonStyles,
} from "./primitives"

const sectionIds = { howItWorks: "how-it-works", crews: "crews", join: "join" } as const

interface SectionProps {
  dictionary: RelayDictionary
  basePath: string
}

export function RelayLanding({ locale }: { locale: RelayLocale }) {
  const dictionary = getRelayDictionary(locale)
  const { path: basePath, htmlLang } = relayLocales[locale]

  return (
    <div lang={htmlLang} className="min-h-dvh bg-relay-bg text-relay-text [--focus-color:theme(colors.relay.accent)]">
      <RelayHeader dictionary={dictionary} basePath={basePath} locale={locale} />
      <main id="obsah">
        <Hero dictionary={dictionary} basePath={basePath} />
        <Concept dictionary={dictionary} basePath={basePath} />
        <HowItWorks dictionary={dictionary} basePath={basePath} />
        <Crews dictionary={dictionary} basePath={basePath} />
        <Memories dictionary={dictionary} basePath={basePath} />
        <FinalCta dictionary={dictionary} basePath={basePath} />
      </main>
      <RelayFooter dictionary={dictionary} locale={locale} />
    </div>
  )
}

function RelayHeader({ dictionary, basePath, locale }: SectionProps & { locale: RelayLocale }) {
  const { nav } = dictionary
  return (
    <header className="border-b border-relay-border">
      <RelayContainer className="flex items-center justify-between gap-4 py-4">
        <a href={basePath} aria-label={nav.homeLabel} className="inline-flex min-h-11 items-center">
          <RelayWordmark />
        </a>
        <div className="flex items-center gap-2 sm:gap-6">
          <nav aria-label={nav.label} className="hidden md:block">
            <ul className="flex gap-6 font-condensed text-lg uppercase tracking-wider">
              <li>
                <ScrollLink basePath={basePath} targetId={sectionIds.howItWorks} className="text-relay-muted hover:text-relay-text">
                  {nav.howItWorks}
                </ScrollLink>
              </li>
              <li>
                <ScrollLink basePath={basePath} targetId={sectionIds.crews} className="text-relay-muted hover:text-relay-text">
                  {nav.crews}
                </ScrollLink>
              </li>
            </ul>
          </nav>
          <RelayLanguageSwitch locale={locale} label={nav.language} />
          <ScrollLink basePath={basePath} targetId={sectionIds.join} className={relayButtonStyles.primary}>
            {nav.join}
          </ScrollLink>
        </div>
      </RelayContainer>
    </header>
  )
}

function Hero({ dictionary, basePath }: SectionProps) {
  const { hero } = dictionary
  return (
    <section className="relative">
      <RelayContainer className="grid gap-10 pb-16 pt-12 md:pt-20 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="font-condensed text-lg uppercase tracking-[0.18em] text-relay-muted">{hero.eyebrow}</p>
          <RelayHeading as="h1" lines={[hero.titleLine1, hero.titleLine2]} className="text-[clamp(64px,10vw,152px)]" />
          <p className="max-w-[36ch] text-lg leading-relaxed text-relay-text sm:text-xl">{hero.lead}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ScrollLink basePath={basePath} targetId={sectionIds.join} className={relayButtonStyles.primary}>
              {hero.primaryCta}
            </ScrollLink>
            <ScrollLink basePath={basePath} targetId={sectionIds.howItWorks} className={relayButtonStyles.secondary}>
              {hero.secondaryCta}
            </ScrollLink>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          <RelayPhoto
            photo={relayPhotos.hero}
            alt={dictionary.photos.hero}
            sizes="(min-width: 1024px) 40vw, 100vw"
            isPriority
            className="aspect-[4/5] w-full"
          />
          <RelayBaton className="absolute -bottom-6 -left-6 w-40 -rotate-[35deg] motion-safe:animate-[relayBaton_1s_ease-out_both] sm:w-56" />
        </div>
      </RelayContainer>
    </section>
  )
}

function Concept({ dictionary }: SectionProps) {
  const { concept } = dictionary
  return (
    <section className="border-t border-relay-border">
      <RelayContainer className="grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6" data-reveal>
          <RelayHeading lines={[concept.title]} accentLast={false} className="text-[clamp(48px,8vw,104px)]" />
          <p className="max-w-[48ch] text-lg leading-relaxed text-relay-muted">{concept.lead}</p>
        </div>
        <ul className="flex flex-col lg:col-span-6 lg:pt-4">
          {concept.benefits.map((benefit) => (
            <li key={benefit.title} className="border-t border-relay-border py-7 last:border-b" data-reveal>
              <h3 className="font-condensed text-[clamp(32px,4.5vw,52px)] font-bold uppercase leading-none text-relay-accent">
                {benefit.title}
              </h3>
              <p className="mt-3 max-w-[44ch] text-relay-muted">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </RelayContainer>
      <RelayPhoto
        photo={relayPhotos.concept}
        alt={dictionary.photos.concept}
        sizes="100vw"
        className="aspect-[21/9] min-h-64 w-full"
      />
    </section>
  )
}

function HowItWorks({ dictionary }: SectionProps) {
  const { howItWorks } = dictionary
  return (
    <section id={sectionIds.howItWorks} className="border-t border-relay-border">
      <RelayContainer className="flex flex-col gap-14 py-20 md:py-28">
        <RelayHeading lines={[howItWorks.title1, howItWorks.title2]} className="text-[clamp(56px,10vw,136px)]" />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {/* The baton line: one handoff after another. */}
          <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-relay-border md:left-0 md:top-[7px] md:h-px md:w-full" />
          {howItWorks.steps.map((step, index) => (
            <li key={step.title} className="relative flex flex-col gap-3 pl-10 md:pl-0 md:pt-10" data-reveal>
              <span aria-hidden="true" className="absolute left-0 top-0 size-[15px] bg-relay-accent" />
              <span className="font-condensed text-xl tabular-nums text-relay-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-condensed text-5xl font-bold uppercase leading-none text-relay-accent">{step.title}</h3>
              <p className="max-w-[28ch] text-relay-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </RelayContainer>
    </section>
  )
}

function Crews({ dictionary }: SectionProps) {
  const { crews } = dictionary
  return (
    <section id={sectionIds.crews} className="border-t border-relay-border bg-relay-surface">
      <RelayContainer className="grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <RelayHeading
          lines={[crews.title1, crews.title2, crews.title3]}
          className="text-[clamp(52px,8.5vw,120px)] lg:col-span-7"
        />
        <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-4">
          {crews.modes.map((mode) => (
            <div key={mode.title} className="border-l-4 border-relay-accent pl-6" data-reveal>
              <h3 className="font-condensed text-4xl font-bold uppercase leading-none text-relay-text">{mode.title}</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-relay-muted">{mode.text}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 border-t border-relay-border pt-10 lg:col-span-12 lg:grid-cols-12" data-reveal>
          <h3 className="font-condensed text-2xl font-semibold uppercase tracking-wider text-relay-accent lg:col-span-3">
            {crews.crewsTitle}
          </h3>
          <p className="max-w-[52ch] text-lg leading-relaxed text-relay-text lg:col-span-5">{crews.crewsText}</p>
          <p className="font-condensed text-2xl font-semibold uppercase leading-tight text-relay-muted lg:col-span-4">
            {crews.anywhere}
          </p>
        </div>
      </RelayContainer>
    </section>
  )
}

function Memories({ dictionary }: SectionProps) {
  const { memories, photos } = dictionary
  return (
    <section className="border-t border-relay-border">
      <RelayContainer className="flex flex-col gap-12 py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <RelayHeading lines={[memories.title]} accentLast={false} className="text-[clamp(52px,9vw,128px)] lg:col-span-7" />
          <p className="max-w-[44ch] text-lg leading-relaxed text-relay-muted lg:col-span-5">{memories.lead}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          <RelayPhoto photo={relayPhotos.memories1} alt={photos.memories1} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7" />
          <div className="grid gap-4 md:col-span-5">
            <RelayPhoto photo={relayPhotos.memories2} alt={photos.memories2} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[16/10]" imageClassName="object-[50%_85%]" />
            <RelayPhoto photo={relayPhotos.memories3} alt={photos.memories3} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[16/10]" />
          </div>
        </div>
      </RelayContainer>
    </section>
  )
}

function FinalCta({ dictionary }: SectionProps) {
  const { finalCta } = dictionary
  return (
    <section id={sectionIds.join} className="border-t border-relay-border">
      <RelayContainer className="flex flex-col gap-10 py-24 md:py-32">
        <RelayBaton className="w-32 -rotate-[35deg]" />
        <RelayHeading lines={[finalCta.title1, finalCta.title2]} className="text-[clamp(64px,12vw,168px)]" />
        <p className="max-w-[40ch] text-xl leading-relaxed text-relay-text">{finalCta.lead}</p>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            <StoreBadge href={relayConfig.appStoreUrl} prefix={finalCta.downloadOn} store={finalCta.appStore} comingSoon={finalCta.comingSoon} />
            <StoreBadge href={relayConfig.googlePlayUrl} prefix={finalCta.getItOn} store={finalCta.googlePlay} comingSoon={finalCta.comingSoon} />
          </div>
          {!relayConfig.appStoreUrl && !relayConfig.googlePlayUrl && (
            <p className="text-relay-muted">{finalCta.launchNote}</p>
          )}
        </div>
      </RelayContainer>
    </section>
  )
}

function RelayFooter({ dictionary, locale }: { dictionary: RelayDictionary; locale: RelayLocale }) {
  const { footer, nav } = dictionary
  const links = [
    { href: relayConfig.privacyUrl, label: footer.privacy },
    { href: relayConfig.termsUrl, label: footer.terms },
    { href: relayConfig.contactEmail && `mailto:${relayConfig.contactEmail}`, label: footer.contact },
    { href: relayConfig.instagramUrl, label: footer.instagram },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href))

  return (
    <footer className="border-t border-relay-border">
      <RelayContainer className="flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <RelayWordmark className="text-3xl" />
          <p className="max-w-[40ch] text-relay-muted">{footer.statement}</p>
          <p className="text-sm text-relay-muted">{formatMessage(footer.copyright, { year: new Date().getFullYear() })}</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          {links.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-relay-muted underline underline-offset-4 hover:text-relay-text">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <RelayLanguageSwitch locale={locale} label={nav.language} />
        </div>
      </RelayContainer>
    </footer>
  )
}
