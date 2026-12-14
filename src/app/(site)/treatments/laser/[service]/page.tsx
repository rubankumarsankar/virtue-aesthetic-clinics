import type { Metadata } from "next";
import { Suspense } from "react";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { laserHub } from "@/data/hubs";

export const generateStaticParams = () => serviceStaticParams(laserHub);

export async function generateMetadata({ params }: PageProps<"/treatments/laser/[service]">): Promise<Metadata> {
  return serviceMetadata(laserHub, (await params).service);
}

export default function LaserServicePage({ params }: PageProps<"/treatments/laser/[service]">) {
  return (
    <Suspense fallback={null}>
      <ServicePage hub={laserHub} params={params} />
    </Suspense>
  );
}
