import type { Metadata } from "next"

import { FeatureList } from "@/components/ui/feature-list"
import { DisplayHeading, Hero, Section, SectionHeader } from "@/components/ui/section"
import { StepList } from "@/components/ui/step-list"

const title = "SpeedyFridge"
const description = "Vieš, čo máš doma. A čo treba zjesť skôr, než to vyhodíš."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/speedyfridge" },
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

const intro =
  "Domácnosť má jednu spoločnú chladničku, mrazničku a špajzu, ale prehľad nemá nikto. SpeedyFridge sleduje, čo kde máte a dokedy to vydrží."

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
  { title: "Naskenuj nákup" },
  { title: "Appka sleduje dátumy" },
  { title: "Zjedz včas, nevyhadzuj" },
] as const

const status = "Aplikácia je vo vývoji. Zatiaľ funguje na pozvánky."

// Placeholder until the real app icon exists. To swap it, put the file in
// /public and replace this component's body with:
// <Image src="/speedyfridge-icon.png" alt="" width={56} height={56} className="size-14 rounded-[14px]" />
function AppIcon() {
  return (
    <div
      aria-hidden="true"
      className="flex size-14 items-center justify-center rounded-[14px] border border-line bg-surface text-fg-strong"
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
    <>
      <Hero>
        <AppIcon />
        <DisplayHeading>{title}</DisplayHeading>
        <p className="max-w-[640px] text-xl leading-[1.55] text-fg-strong">{description}</p>
        <p className="max-w-[640px] text-lg leading-relaxed">{intro}</p>
      </Hero>

      <Section hasDivider>
        <FeatureList items={features} headingLevel="h2" />
      </Section>

      <Section hasDivider>
        <SectionHeader title="Ako to funguje" />
        <StepList steps={steps} />
        <p className="text-[15px] text-fg-muted">{status}</p>
      </Section>
    </>
  )
}
