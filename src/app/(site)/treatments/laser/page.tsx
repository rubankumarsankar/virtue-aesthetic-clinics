import type { Metadata } from "next";
import HubPage, { hubMetadata } from "@/components/hub/HubPage";
import { laserHub } from "@/data/hubs";

export const metadata: Metadata = hubMetadata(laserHub);

export default function LaserTreatmentsPage() {
  return <HubPage hub={laserHub} />;
}
