import type { CompanyData } from "./types"

export const companyData: CompanyData = {
  name: "Lemhauz",
  fullName: "Lemhauz s.r.o.",
  // Fill in from the business register; empty values are simply not shown.
  companyId: "",
  registeredAddress: "",
  founded: 2021,
  location: "Bratislava",
  website: "https://lemhauz.sk",

  contact: {
    email: "info@lemhauz.sk",
    phone: "+421 902 890 544",
    phoneFormatted: "+421902890544",
  },

  navigation: [
    { targetId: "sluzby", label: "Služby" },
    { targetId: "projekty", label: "Projekty" },
    { targetId: "postup", label: "Ako pracujeme" },
    { targetId: "onas", label: "O nás" },
  ],

  socialLinks: [
    { name: "Instagram", url: "https://instagram.com/lemhauz" },
  ],

  privacyPolicy: { href: "/ochrana-osobnych-udajov", label: "Ochrana osobných údajov" },

  seo: {
    title: "Lemhauz - IT Riešenia, Vývoj Aplikácií a Grafický Dizajn",
    description: "Firemná identita, weby a mobilné aplikácie z jednej ruky. Navrhneme, ako vaša firma vyzerá, a postavíme web alebo aplikáciu, ktorá z návštevníkov robí klientov. Bratislava, Slovensko.",
    keywords: "vývoj aplikácií, webové stránky, grafický dizajn, podniková architektúra, React, Next.js, IT riešenia, Bratislava, Slovensko",
    ogTitle: "Lemhauz - IT Riešenia a Grafický Dizajn",
    ogDescription: "Firemná identita, weby a mobilné aplikácie z jednej ruky. Od loga až po spustenie.",
  }
}
