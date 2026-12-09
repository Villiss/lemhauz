import { RelayLanding } from "@/features/relay/components/RelayLanding"
import { buildRelayMetadata } from "@/features/relay/metadata"

export const metadata = buildRelayMetadata("sk")

export default function RelaySkPage() {
  return <RelayLanding locale="sk" />
}
