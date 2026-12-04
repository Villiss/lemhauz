"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

import { defaultContactPackageId, type ContactPackageId } from "@/lib/contactSchema"

type PackageSelection = readonly [ContactPackageId, (packageId: ContactPackageId) => void]

const ContactPackageContext = createContext<PackageSelection | null>(null)

// Lets package CTAs elsewhere on the page preselect the package in ContactForm.
export function ContactPackageProvider({ children }: { children: ReactNode }) {
  const selection = useState<ContactPackageId>(defaultContactPackageId)

  return (
    <ContactPackageContext.Provider value={selection}>
      {children}
    </ContactPackageContext.Provider>
  )
}

// Falls back to local state, so ContactForm also works on pages without the provider.
export function useContactPackage(): PackageSelection {
  const context = useContext(ContactPackageContext)
  const localSelection = useState<ContactPackageId>(defaultContactPackageId)

  return context ?? localSelection
}
