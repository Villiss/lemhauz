import type { HomeContent } from "./types"

// Static homepage copy. Projects, testimonials and FAQ items live in Sanity (lib/content.ts).
// Texts in [square brackets] are placeholders waiting for real content — keep them verbatim.
export const homeContent: HomeContent = {
  hero: {
    label: "Firemná identita · Weby · Mobilné aplikácie",
    title: "Značka a aplikácie, vďaka ktorým si vás zákazníci vyberú.",
    lead: "Navrhneme, ako vaša firma vyzerá, a postavíme web alebo aplikáciu, ktorá z návštevníkov robí klientov. Od loga až po spustenie to robí jeden tím.",
    primaryCta: { label: "Chcem nezáväznú konzultáciu", targetId: "kontakt" },
    secondaryCta: { label: "Pozrieť projekty", targetId: "projekty" },
    highlights: [
      "Prvá konzultácia zdarma",
      "Návrh uvidíte skôr, než začneme programovať",
      "Cenu poznáte ešte pred začiatkom prác",
    ],
  },

  clients: {
    label: "Dôverujú nám",
    names: ["Plast Renew", "Soto Privé", "Nördites", "Akadémia max60", "Belt & At", "JX Motion"],
  },

  packages: {
    label: "Čo pre vás urobíme",
    title: "Vyberte si, s čím začneme",
    lead: "Značka a web patria k sebe. Môžete začať jedným, alebo to celé nechať na nás.",
    items: [
      {
        id: "identity",
        label: "Značka",
        title: "Firemná identita",
        audience: "Pre firmy, ktoré chcú pôsobiť profesionálne a odlíšiť sa od konkurencie.",
        features: [
          "Logo a vizuálny štýl",
          "Farby, písmo, brand manuál",
          "Vizitky, prezentácie, sociálne siete",
        ],
        cta: "Chcem identitu",
      },
      {
        id: "complete",
        label: "Kompletný balík",
        badge: "Odporúčame",
        title: "Identita + web alebo aplikácia",
        audience: "Navrhneme celý digitálny vzhľad firmy, od loga až po spustenú stránku či aplikáciu.",
        features: [
          "Všetko z balíkov Značka aj Digitál",
          "Jeden štýl všade: logo, web, aplikácia, materiály",
          "Jeden tím a jeden kontakt, žiadne preposielanie podkladov",
        ],
        cta: "Chcem kompletný balík",
        isFeatured: true,
      },
      {
        id: "digital",
        label: "Digitál",
        title: "Web alebo aplikácia",
        audience: "Pre firmy, ktoré už značku majú a potrebujú, aby im online prinášala klientov.",
        features: [
          "Dizajn na mieru podľa vašej značky",
          "Web, webová aplikácia alebo iOS a Android",
          "SEO základ, spustenie a podpora",
        ],
        cta: "Chcem web alebo aplikáciu",
      },
    ],
    helpText: "Neviete, čo vybrať?",
    helpLink: { label: "Poradíme vám na konzultácii zdarma.", targetId: "kontakt" },
  },

  projects: {
    label: "Projekty",
    title: "Na čom sme pracovali",
  },

  whyUs: {
    label: "Prečo my",
    title: "Čo dostanete navyše",
    items: [
      { title: "Jeden tím na všetko", text: "Logo, web aj aplikácia v jednom štýle. Nemusíte koordinovať tri firmy." },
      { title: "Hovoríte priamo s nami", text: "Nemáme account manažérov, píšete priamo ľuďom, ktorí váš projekt robia." },
      { title: "Vidíte to skôr, než sa to robí", text: "Najprv schválite návrh, až potom programujeme, takže vás na konci nič neprekvapí." },
      { title: "Spustením to nekončí", text: "Po spustení sa staráme o úpravy, aktualizácie aj ďalší rozvoj. Nemusíte hľadať nikoho nového." },
    ],
  },

  testimonials: {
    label: "Referencie",
    title: "Čo hovoria klienti",
  },

  process: {
    label: "Ako pracujeme",
    title: "Od prvého hovoru po spustenie",
    steps: [
      { title: "Konzultácia zdarma", text: "Zistíme, čo potrebujete. Potom dostanete presnú ponuku s cenou a termínom." },
      { title: "Návrh", text: "Ukážeme vám dizajn. Upravujeme, kým nie ste spokojní." },
      { title: "Vývoj", text: "Postavíme web alebo aplikáciu. Priebežne vidíte, ako to rastie." },
      { title: "Spustenie a podpora", text: "Spustíme, zaškolíme vás a ostávame k dispozícii." },
    ],
  },

  about: {
    label: "O nás",
    title: "Ľudia, s ktorými budete pracovať",
    text: "Sme malé štúdio z Bratislavy. Traja ľudia, ktorí navrhujú značky a stavajú weby a aplikácie od roku 2021. Nemáme account manažérov ani subdodávateľov: s kým sa rozprávate na konzultácii, ten na vašom projekte aj pracuje.",
    projectsLabel: "dokončených projektov",
    foundedLabel: "rok založenia",
  },

  faq: {
    label: "Otázky",
    title: "Na čo sa pýtate najčastejšie",
  },

  contact: {
    label: "Kontakt",
    title: "Povedzte nám o svojom projekte.",
    lead: "Konzultácia je zadarmo a nezáväzná. Ozveme sa vám a navrhneme ďalší krok.",
    form: {
      packageLegend: "S čím vám môžeme pomôcť?",
      nameLabel: "Meno",
      contactLabel: "Email alebo telefón",
      messageLabel: "Pár slov o projekte (nepovinné)",
      submit: "Chcem nezáväznú konzultáciu",
      note: "Kontakt použijeme len na odpoveď k vášmu projektu.",
    },
  },
}
