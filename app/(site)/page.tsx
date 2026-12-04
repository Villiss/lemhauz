import type { Metadata } from "next"

import { ContactPackageProvider } from "@/components/ContactPackageContext"
import { HeroSection } from "@/components/home/HeroSection"
import { ClientsStrip } from "@/components/home/ClientsStrip"
import { PackagesSection } from "@/components/home/PackagesSection"
import { ProjectsSection } from "@/components/home/ProjectsSection"
import { WhyUsSection } from "@/components/home/WhyUsSection"
import { TestimonialsSection } from "@/components/home/TestimonialsSection"
import { ProcessSection } from "@/components/home/ProcessSection"
import { AboutSection } from "@/components/home/AboutSection"
// FAQ is hidden until the answers are final (content lives in Sanity) — re-enable both lines.
// import { FaqSection } from "@/components/home/FaqSection"
import { ContactSection } from "@/components/home/ContactSection"
import { homeContent } from "@/lib/homeContent"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <ContactPackageProvider>
      <HeroSection content={homeContent.hero} />
      <ClientsStrip content={homeContent.clients} />
      <PackagesSection content={homeContent.packages} />
      <ProjectsSection content={homeContent.projects} />
      <WhyUsSection content={homeContent.whyUs} />
      <TestimonialsSection content={homeContent.testimonials} />
      <ProcessSection content={homeContent.process} />
      <AboutSection content={homeContent.about} />
      {/* <FaqSection content={homeContent.faq} /> */}
      <ContactSection content={homeContent.contact} />
    </ContactPackageProvider>
  )
}
