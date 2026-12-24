import type { Metadata } from "next";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { laserHub } from "@/data/hubs";

// Every slug is prerendered, and the page deliberately has no Suspense placeholder (see below), so a navigation
// here waits briefly for the prerendered page instead of flashing a placeholder. This tells the dev-only
// instant-navigation check that this is intended.
export const instant = false;

export const generateStaticParams = () => serviceStaticParams(laserHub);

export async function generateMetadata({ params }: PageProps<"/treatments/laser/[service]">): Promise<Metadata> {
  return serviceMetadata(laserHub, (await params).service);
}

export default function LaserServicePage({ params }: PageProps<"/treatments/laser/[service]">) {
  return (
    // Every slug comes from generateStaticParams (unknown ones get a 404 in src/proxy.ts), so the page is fully
    // prerendered with no Suspense boundary: the content is in the HTML in place, and the footer never jumps.
    <ServicePage hub={laserHub} params={params} />
  );
}
