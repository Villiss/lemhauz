import { createClient } from "@sanity/client"

import { apiVersion, dataset, isSanityConfigured, projectId } from "./env"

// Public dataset, published content only — no token needed for reading.
// null until Sanity is configured: createClient throws without a projectId, which would break the build.
export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null
