import type { Metadata } from "next";
import ContouringPage from "@/components/hub/ContouringPage";
import { detailMetadata } from "@/components/hub/ServicePage";
import { doubleChin as d } from "@/data/double-chin";
import { DOUBLE_CHIN_PATH } from "@/data/hubs";

export const metadata: Metadata = d.meta ? detailMetadata(d.meta, DOUBLE_CHIN_PATH) : {};

export default function DoubleChinPage() {
  return <ContouringPage d={d} path={DOUBLE_CHIN_PATH} />;
}
