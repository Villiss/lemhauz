import type { ContactPackageId } from "./contactSchema"

// Company Data Types
export interface ContactInfo {
  email: string
  phone: string
  phoneFormatted: string
}

// In-page link to a homepage section (rendered by ScrollLink).
export interface SectionLink {
  targetId: string
  label: string
}

export interface PageLink {
  href: string
  label: string
}

export interface SocialLink {
  name: string
  url: string
}

// Content managed in Sanity, mapped to plain data by lib/content.ts.
export interface Project {
  id: string
  name: string
  description: string
  url: string
  category?: string
  imageUrl: string
}

export interface SEOData {
  title: string
  description: string
  keywords: string
  ogTitle: string
  ogDescription: string
}

export interface CompanyData {
  name: string
  fullName: string
  companyId: string
  registeredAddress: string
  founded: number
  location: string
  website: string
  contact: ContactInfo
  navigation: SectionLink[]
  socialLinks: SocialLink[]
  privacyPolicy: PageLink
  seo: SEOData
}

// Homepage Content Types
export interface TextItem {
  title: string
  text: string
}

export interface SectionCopy {
  label: string
  title: string
  lead?: string
}

export interface ServicePackage {
  id: Exclude<ContactPackageId, "undecided">
  label: string
  title: string
  audience: string
  features: string[]
  cta: string
  badge?: string
  isFeatured?: boolean
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  company?: string
}

export interface HomeContent {
  hero: {
    label: string
    title: string
    lead: string
    primaryCta: SectionLink
    secondaryCta: SectionLink
    highlights: string[]
  }
  clients: {
    label: string
    names: string[]
  }
  packages: SectionCopy & {
    items: ServicePackage[]
    helpText: string
    helpLink: SectionLink
  }
  projects: SectionCopy
  whyUs: SectionCopy & {
    items: TextItem[]
  }
  testimonials: SectionCopy
  process: SectionCopy & {
    steps: TextItem[]
  }
  about: SectionCopy & {
    text: string
    projectsLabel: string
    foundedLabel: string
  }
  faq: SectionCopy
  contact: SectionCopy & {
    form: {
      packageLegend: string
      nameLabel: string
      contactLabel: string
      messageLabel: string
      submit: string
      note: string
    }
  }
}
