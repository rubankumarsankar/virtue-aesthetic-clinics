import type { Metadata } from "next";
import HubPage, { hubMetadata } from "@/components/hub/HubPage";
import { skinHub } from "@/data/hubs";

export const metadata: Metadata = hubMetadata(skinHub);

export default function SkinTreatmentsPage() {
  return <HubPage hub={skinHub} />;
}
