import type { Metadata } from "next";
import { Suspense } from "react";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { hairHub } from "@/data/hubs";

export const generateStaticParams = () => serviceStaticParams(hairHub);

export async function generateMetadata({ params }: PageProps<"/treatments/hair/[service]">): Promise<Metadata> {
  return serviceMetadata(hairHub, (await params).service);
}

export default function HairServicePage({ params }: PageProps<"/treatments/hair/[service]">) {
  return (
    <Suspense fallback={null}>
      <ServicePage hub={hairHub} params={params} />
    </Suspense>
  );
}
