import { publicClinic } from "@/lib/settings";
import type { ReactNode } from "react";
import Script from "next/script";
import SiteChrome from "@/components/layout/SiteChrome";
import ClinicTool from "@/components/layout/ClinicTool";
import { clinicInfo } from "@/lib/clinic-tool";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, clinicSchema, doctorSchemas, graph, websiteSchema } from "@/lib/seo";
import { getPublicServices } from "@/lib/services";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  // Cached ("use cache" + tag), so this stays part of the static shell.
  const [services, clinic] = await Promise.all([getPublicServices(), publicClinic()]);
  return (
    <>
      <JsonLd data={graph(clinicSchema(services, clinic), websiteSchema(), doctorSchemas())} />
      <ClinicTool details={clinicInfo(clinic, absoluteUrl("/contact"))} />
      <SiteChrome>{children}</SiteChrome>
      <Script id="gtag-init">{`
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag('js', new Date());
      `}</Script>
      <Script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TD4CFF8C" />
    </>
  );
}
