import type { Metadata } from "next";
import HubPage, { hubMetadata } from "@/components/hub/HubPage";
import { rejuvenationHub } from "@/data/hubs";

export const metadata: Metadata = hubMetadata(rejuvenationHub);

export default function RejuvenationTreatmentsPage() {
  return <HubPage hub={rejuvenationHub} />;
}
