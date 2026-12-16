import type { Metadata } from "next";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { hairHub } from "@/data/hubs";

export const generateStaticParams = () => serviceStaticParams(hairHub);

export async function generateMetadata({ params }: PageProps<"/treatments/hair/[service]">): Promise<Metadata> {
  return serviceMetadata(hairHub, (await params).service);
}

export default function HairServicePage({ params }: PageProps<"/treatments/hair/[service]">) {
  return (
    // Every slug comes from generateStaticParams (unknown ones get a 404 in src/proxy.ts), so the page is fully
    // prerendered with no Suspense boundary: the content is in the HTML in place, and the footer never jumps.
    <ServicePage hub={hairHub} params={params} />
  );
}
