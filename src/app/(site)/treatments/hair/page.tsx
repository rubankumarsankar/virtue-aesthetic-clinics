import type { Metadata } from "next";
import HubPage, { hubMetadata } from "@/components/hub/HubPage";
import { hairHub } from "@/data/hubs";

export const metadata: Metadata = hubMetadata(hairHub);

export default function HairTreatmentsPage() {
  return <HubPage hub={hairHub} />;
}
