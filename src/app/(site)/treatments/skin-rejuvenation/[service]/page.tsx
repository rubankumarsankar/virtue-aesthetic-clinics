import type { Metadata } from "next";
import { Suspense } from "react";
import ServicePage, { serviceMetadata, serviceStaticParams } from "@/components/hub/ServicePage";
import { rejuvenationHub } from "@/data/hubs";

export const generateStaticParams = () => serviceStaticParams(rejuvenationHub);

export async function generateMetadata({ params }: PageProps<"/treatments/skin-rejuvenation/[service]">): Promise<Metadata> {
  return serviceMetadata(rejuvenationHub, (await params).service);
}

export default function SkinRejuvenationServicePage({ params }: PageProps<"/treatments/skin-rejuvenation/[service]">) {
  return (
    <Suspense fallback={null}>
      <ServicePage hub={rejuvenationHub} params={params} />
    </Suspense>
  );
}
