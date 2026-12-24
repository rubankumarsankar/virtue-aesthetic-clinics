import type { Metadata } from "next";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { skinHub } from "@/data/hubs";

// Every slug is prerendered, and the page deliberately has no Suspense placeholder (see below), so a navigation
// here waits briefly for the prerendered page instead of flashing a placeholder. This tells the dev-only
// instant-navigation check that this is intended.
export const instant = false;

export const generateStaticParams = () => serviceStaticParams(skinHub);

export async function generateMetadata({ params }: PageProps<"/treatments/skin/[service]">): Promise<Metadata> {
  return serviceMetadata(skinHub, (await params).service);
}

export default function SkinServicePage({ params }: PageProps<"/treatments/skin/[service]">) {
  return (
    // Every slug comes from generateStaticParams (unknown ones get a 404 in src/proxy.ts), so the page is fully
    // prerendered with no Suspense boundary: the content is in the HTML in place, and the footer never jumps.
    <ServicePage hub={skinHub} params={params} />
  );
}
