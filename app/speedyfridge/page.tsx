import type { Metadata } from "next"
import { Fraunces } from "next/font/google"

// Self-hosted at build time by next/font, so it passes the `font-src 'self'` CSP.
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  display: "swap",
})

const title = "SpeedyFridge"
const description = "Vieš, čo máš doma. A čo treba zjesť skôr, než to vyhodíš."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "sk_SK",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
}

// Page-scoped palette as CSS variables. Tailwind here uses `darkMode: class`,
// so the system preference is read through an arbitrary media variant instead.
// No inline `style` attributes: the CSP only allows nonce'd styles.
const themeTokens = [
  "[--sf-bg:#F4F6F2]",
  "[--sf-fg:#0E110E]",
  "[--sf-muted:rgb(14_17_14/0.72)]",
  "[--sf-line:rgb(14_17_14/0.12)]",
  "[--sf-accent:#3A7338]",
  "[--sf-door:#E3ECE1]",
  "[--sf-brand:#529C4F]",
  "[@media(prefers-color-scheme:dark)]:[--sf-bg:#0E110E]",
  "[@media(prefers-color-scheme:dark)]:[--sf-fg:#F4F6F2]",
  "[@media(prefers-color-scheme:dark)]:[--sf-muted:rgb(244_246_242/0.72)]",
  "[@media(prefers-color-scheme:dark)]:[--sf-line:rgb(244_246_242/0.14)]",
  "[@media(prefers-color-scheme:dark)]:[--sf-accent:#7DB87A]",
  "[@media(prefers-color-scheme:dark)]:[--sf-door:#182217]",
].join(" ")

const features = [
  {
    title: "Spoločná domácnosť",
    text: "Každý člen vidí tie isté zásoby a mení ich naživo. Pozvanie je na jeden kód.",
  },
  {
    title: "Úložiská",
    text: "Chladnička, mraznička, špajza alebo čokoľvek iné. Vždy vieš, kde daná vec leží.",
  },
  {
    title: "Dátumy spotreby",
    text: "Appka zoradí potraviny podľa toho, čo treba minúť najskôr, a ozve sa, kým je čas.",
  },
  {
    title: "Nákupný zoznam",
    text: "Zdieľaný, s odškrtávaním. To, čo kupuješ pravidelne, sa navrhne samo.",
  },
] as const

const steps = [
  "Naskenuj nákup",
  "Appka sleduje dátumy",
  "Zjedz včas, nevyhadzuj",
] as const

// Placeholder until the real app icon exists. To swap it, put the file in
// /public and replace this component's body with:
// <Image src="/speedyfridge-icon.png" alt="" width={56} height={56} className="size-14 rounded-[14px]" />
function AppIcon() {
  return (
    <div
      aria-hidden="true"
      className="flex size-14 items-center justify-center rounded-[14px] bg-[var(--sf-brand)] text-white"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M6.5 9.5h11M9.5 5v2M9.5 12.5v3" />
      </svg>
    </div>
  )
}

export default function SpeedyFridgePage() {
  return (
    <div
      className={`${themeTokens} min-h-dvh bg-[var(--sf-bg)] text-[var(--sf-fg)]`}
    >
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-4 sm:px-8 sm:pt-12">
        {/* The fridge door: the page's one expressive element. */}
        <header className="relative rounded-[1.75rem] bg-[var(--sf-door)] px-6 pb-12 pt-8 motion-safe:animate-[fadeInUp_0.8s_ease-out_both] sm:px-12 sm:pb-16 sm:pt-12">
          <span
            aria-hidden="true"
            className="absolute right-3 top-24 h-24 w-1.5 rounded-full bg-[var(--sf-brand)] sm:right-6 sm:top-28 sm:h-36"
          />
          <AppIcon />
          <h1
            className={`${fraunces.className} mt-12 text-[clamp(2.25rem,10.5vw,5rem)] font-semibold leading-[0.95] tracking-tight`}
          >
            SpeedyFridge
          </h1>
          <p
            className={`${fraunces.className} mt-5 max-w-[24ch] text-2xl leading-snug sm:text-3xl`}
          >
            {description}
          </p>
        </header>

        <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-[var(--sf-muted)] sm:px-12">
          Domácnosť má jednu spoločnú chladničku, mrazničku a špajzu, ale
          prehľad nemá nikto. SpeedyFridge sleduje, čo kde máte a dokedy to
          vydrží.
        </p>

        <div className="mt-12 grid gap-x-10 sm:grid-cols-2 sm:px-12">
          {features.map((feature) => (
            <section
              key={feature.title}
              className="border-t border-[var(--sf-line)] py-6"
            >
              <h2 className={`${fraunces.className} text-xl font-semibold`}>
                {feature.title}
              </h2>
              <p className="mt-2 max-w-[45ch] leading-relaxed text-[var(--sf-muted)]">
                {feature.text}
              </p>
            </section>
          ))}
        </div>

        <section aria-labelledby="ako-to-funguje" className="mt-16 sm:px-12">
          <h2
            id="ako-to-funguje"
            className={`${fraunces.className} text-3xl font-semibold`}
          >
            Ako to funguje
          </h2>
          {/* role="list" keeps list semantics in Safari once markers are removed. */}
          <ol role="list" className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {steps.map((step, index) => (
              <li key={step}>
                <span
                  aria-hidden="true"
                  className={`${fraunces.className} block text-5xl leading-none text-[var(--sf-accent)]`}
                >
                  {index + 1}
                </span>
                <p className="mt-3 text-lg">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-16 border-t border-[var(--sf-line)] pt-6 text-sm text-[var(--sf-muted)] sm:mx-12">
          Aplikácia je vo vývoji. Zatiaľ funguje na pozvánky.
        </p>
      </main>
    </div>
  )
}
