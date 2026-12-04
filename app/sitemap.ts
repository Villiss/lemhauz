import type { MetadataRoute } from "next"

import { companyData } from "@/lib/data"

// Add new public pages here. /speedyfridge is left out on purpose — it's reached only from the app.
const publicPaths = ["/", companyData.privacyPolicy.href, "/relay", "/relay/sk"]

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: new URL(path, companyData.website).toString(),
    priority: path === "/" ? 1 : 0.3,
  }))
}
