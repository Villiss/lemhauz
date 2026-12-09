import type { Metadata } from "next"

import { Eyebrow } from "@/components/ui/eyebrow"
import { Prose } from "@/components/ui/prose"
import { DisplayHeading, Hero, Section } from "@/components/ui/section"
import { companyData } from "@/lib/data"

const { fullName, companyId, registeredAddress, location, contact, privacyPolicy } = companyData
const controllerDetails = [companyId && `IČO ${companyId}`, registeredAddress ? `so sídlom ${registeredAddress}` : location]
  .filter(Boolean)
  .join(", ")

// Bump when the policy text changes.
const effectiveDate = "4. decembra 2026"

export const metadata: Metadata = {
  title: privacyPolicy.label,
  description: `Ako ${fullName} spracúva osobné údaje z kontaktného formulára a webu.`,
  alternates: { canonical: privacyPolicy.href },
}

// Draft based on what the site actually collects — have it reviewed before relying on it legally.
export default function PrivacyPolicyPage() {
  return (
    <>
      <Hero className="pb-12">
        <Eyebrow>Účinné od {effectiveDate}</Eyebrow>
        <DisplayHeading>{privacyPolicy.label}</DisplayHeading>
      </Hero>

      <Section hasDivider containerClassName="pt-12 md:pt-16">
        <Prose>
          <h2>Kto spracúva vaše údaje</h2>
          <p>
            Prevádzkovateľom je <strong>{fullName}</strong>, {controllerDetails}.
            S otázkami o vašich údajoch nám píšte na <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>

          <h2>Aké údaje zbierame</h2>
          <p>Cez kontaktný formulár nám posielate:</p>
          <ul>
            <li>meno,</li>
            <li>email alebo telefónne číslo,</li>
            <li>vybranú službu a správu, ak ju napíšete.</li>
          </ul>
          <p>Iné osobné údaje cez web nezbierame a nepoužívame cookies.</p>

          <h2>Prečo a na akom právnom základe</h2>
          <p>
            Údaje z formulára používame len na to, aby sme vám odpovedali a pripravili ponuku. Právnym základom je
            vykonanie opatrení pred uzavretím zmluvy na vašu žiadosť podľa čl. 6 ods. 1 písm. b) GDPR.
          </p>

          <h2>Ako dlho ich uchovávame</h2>
          <p>
            Ak spolupráca nevznikne, údaje vymažeme najneskôr do 12 mesiacov od poslednej komunikácie. Ak vznikne,
            uchovávame ich počas spolupráce a potom tak dlho, ako nám ukladajú právne predpisy.
          </p>

          <h2>Komu ich odovzdávame</h2>
          <p>Údaje nepredávame. Pri prevádzke webu využívame týchto sprostredkovateľov:</p>
          <ul>
            <li><strong>Vercel Inc.</strong> – hosting webu a anonymná analytika návštevnosti,</li>
            <li><strong>Resend</strong> – doručenie správy z formulára do našej emailovej schránky.</li>
          </ul>
          <p>
            Ak niektorý z nich spracúva údaje mimo EÚ, deje sa tak len so zárukami podľa GDPR, napríklad na základe štandardných zmluvných doložiek EÚ.
          </p>

          <h2>Analytika</h2>
          <p>
            Návštevnosť meriame cez Vercel Web Analytics. Nepoužíva cookies a nezbiera údaje, podľa ktorých by sa dalo
            zistiť, kto ste. Vidíme len súhrnné čísla, napríklad počet návštev stránky.
          </p>

          <h2>Vaše práva</h2>
          <p>Máte právo:</p>
          <ul>
            <li>vedieť, aké údaje o vás máme, a dostať ich kópiu,</li>
            <li>dať ich opraviť alebo vymazať,</li>
            <li>obmedziť ich spracúvanie alebo namietať proti nemu,</li>
            <li>preniesť ich k inému prevádzkovateľovi.</li>
          </ul>
          <p>
            Stačí napísať na <a href={`mailto:${contact.email}`}>{contact.email}</a>. Ak máte pocit, že s údajmi
            narábame nesprávne, môžete sa obrátiť na Úrad na ochranu osobných údajov Slovenskej republiky
            (<a href="https://dataprotection.gov.sk" target="_blank" rel="noopener noreferrer">dataprotection.gov.sk</a>).
          </p>
        </Prose>
      </Section>
    </>
  )
}
