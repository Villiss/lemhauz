import type { MetadataRoute } from "next"

import { companyData } from "@/lib/data"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${companyData.website}/sitemap.xml`,
  }
}
