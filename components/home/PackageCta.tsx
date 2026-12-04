"use client"

import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { ScrollLink } from "@/components/ScrollLink"
import { useContactPackage } from "@/components/ContactPackageContext"
import { Analytics } from "@/lib/analytics"
import type { ContactPackageId } from "@/lib/contactSchema"

interface PackageCtaProps {
  packageId: ContactPackageId
  variant: "secondary" | "inverse"
  children: ReactNode
}

// Jumps to the contact form with this package preselected.
export function PackageCta({ packageId, variant, children }: PackageCtaProps) {
  const [, setSelectedPackageId] = useContactPackage()

  const handleClick = () => {
    setSelectedPackageId(packageId)
    Analytics.packageCtaClicked(packageId)
  }

  return (
    <Button asChild variant={variant} size="md">
      <ScrollLink targetId="kontakt" onClick={handleClick}>
        {children}
      </ScrollLink>
    </Button>
  )
}
