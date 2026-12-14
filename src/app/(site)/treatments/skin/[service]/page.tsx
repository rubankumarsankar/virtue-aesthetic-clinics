import type { Metadata } from "next";
import { Suspense } from "react";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { skinHub } from "@/data/hubs";

export const generateStaticParams = () => serviceStaticParams(skinHub);

export async function generateMetadata({ params }: PageProps<"/treatments/skin/[service]">): Promise<Metadata> {
  return serviceMetadata(skinHub, (await params).service);
}

export default function SkinServicePage({ params }: PageProps<"/treatments/skin/[service]">) {
  return (
    <Suspense fallback={null}>
      <ServicePage hub={skinHub} params={params} />
    </Suspense>
  );
}
