import { RelayLanding } from "@/features/relay/components/RelayLanding"
import { buildRelayMetadata } from "@/features/relay/metadata"

export const metadata = buildRelayMetadata("en")

export default function RelayPage() {
  return <RelayLanding locale="en" />
}
