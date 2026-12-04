// Content shown while Sanity isn't configured (no NEXT_PUBLIC_SANITY_PROJECT_ID).
// Also the seed for studio/scripts/import-content.ts — once imported, edit content in the Studio, not here.
// Relative type-only imports: the Studio script imports this file and doesn't know the "@/" alias.
import type { Project, Testimonial, TextItem } from "./types"

// imageUrl points to /public; the import script uploads the same files to Sanity.
export const localProjects: Project[] = [
  { id: "plastRenew", name: "Plast Renew", description: "Technológia chemického recyklovania", url: "https://www.plastrenew.com/sk", imageUrl: "/plastrenew.png", category: "Identita + Web" },
  { id: "sotoPrive", name: "Soto Privé", description: "Luxusné Apartmány v Španielsku", url: "https://www.sotoprive.com/", imageUrl: "/sotoprive.png", category: "Web" },
  { id: "nordites", name: "Nördites", description: "Priemyselné tesnenia a spojovací materiál", url: "https://www.nordites.com/", imageUrl: "/nordites.png" },
  { id: "akademia", name: "Akadémia max60", description: "Oficiálna motokárová škola haly MAX60", url: "https://app.max60.academy/", imageUrl: "/akademia.png", category: "Web" },
  { id: "beltat", name: "Belt & At", description: "Priemyselné tesnenia a spojovací materiál pre každý sektor", url: "https://www.beltat.com/", imageUrl: "/beltat.png" },
  { id: "twu", name: "TWU", description: "Travel with us", url: "https://www.twu.sk/", imageUrl: "/twu.png" },
  { id: "mmwallprint", name: "mmwallprint", description: "Revolúcia v Tlači stien", url: "https://www.mmwallprint.com/", imageUrl: "/mmwallprint.png" },
  { id: "veteranyzb", name: "Veterány Záhorská Bystrica", description: "Veterány Záhorská Bystrica", url: "https://www.veteranyzb.sk/", imageUrl: "/veteranyzb.png" },
  { id: "terapiatatiana", name: "Terapia Tatiana", description: "Kraniosakralná terapia", url: "https://www.terapiatatiana.sk/", imageUrl: "/terapiatatiana.png" },
  { id: "jxmotion", name: "JX Motion eshop", description: "Eshop pre predaj motokár a súčiastok Tillotson", url: "https://jxmotion-shop.vercel.app/", imageUrl: "/jxmotion.png" },
  { id: "xlinebus", name: "Xlinebus", description: "Autobusová preprava a odťahová služba", url: "https://www.xlinebus.sk/", imageUrl: "/xlinebus.png", category: "Web" },
]

// Real reviews, verbatim from lukasvilim.sk — never invent or edit testimonials.
export const localTestimonials: Testimonial[] = [
  {
    id: "tomas-s",
    quote: "Vďaka Lukášovi má moja stavebná firma skvelú webovú prezentáciu. Nová stránka dokonale zobrazuje naše poslanie v oblasti stavby rodinných domov. Profesionálne, rýchlo a bez komplikácií. Odporúčam Lukáša všetkým, ktorí chcú kvalitný online výklad svojho biznisu.",
    name: "Tomáš S.",
    company: "Stavebná firma",
  },
  {
    id: "alex-l",
    quote: "S Lukášom bola výborná spolupráca. Jeho profesionálny prístup k robote a ochota pridať niečo navyše mi zaručila 100% spokojnosť. Dodržané dohodnuté termíny a hlavne splnenie predstavy a popisu ktorú sme mali určenú.",
    name: "Alex L.",
  },
]

// Answers in [brackets] are placeholders waiting for real content.
export const localFaqItems: TextItem[] = [
  { title: "Koľko to bude stáť?", text: "Každý projekt je iný, preto cenu povieme až po konzultácii. Ponuku dostanete bez záväzkov a pred začiatkom prác." },
  { title: "Ako dlho to trvá?", text: "Závisí od rozsahu. Presný harmonogram dostanete spolu s ponukou, ešte kým sa pre nás rozhodnete." },
  { title: "Komu patrí dizajn a kód?", text: "Vám. Po dokončení a zaplatení dostanete zdrojové súbory dizajnu, kód aj všetky prístupy." },
  { title: "Budem si vedieť web upravovať sám?", text: "Áno. Web vieme pripraviť tak, aby ste texty, obrázky či referencie menili sami cez jednoduchú administráciu, bez programovania." },
  { title: "Čo ak ešte neviem presne, čo chcem?", text: "To je úplne v poriadku. Na konzultácii to spolu vyjasníme." },
]
