import type { Metadata } from "next";
import ContouringPage from "@/components/hub/ContouringPage";
import { detailMetadata } from "@/components/hub/ServicePage";
import { LIPOLYSIS_PATH } from "@/data/hubs";
import { lipolysis as d } from "@/data/lipolysis";

export const metadata: Metadata = d.meta ? detailMetadata(d.meta, LIPOLYSIS_PATH) : {};

export default function LipolysisPage() {
  return <ContouringPage d={d} path={LIPOLYSIS_PATH} />;
}
