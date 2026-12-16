import type { Metadata } from "next";
import ContouringPage from "@/components/hub/ContouringPage";
import { detailMetadata } from "@/components/hub/ServicePage";
import { bodyContouring as d } from "@/data/body-contouring";
import { BODY_CONTOURING_PATH } from "@/data/hubs";

export const metadata: Metadata = d.meta ? detailMetadata(d.meta, BODY_CONTOURING_PATH) : {};

export default function BodyContouringPage() {
  return <ContouringPage d={d} path={BODY_CONTOURING_PATH} />;
}
