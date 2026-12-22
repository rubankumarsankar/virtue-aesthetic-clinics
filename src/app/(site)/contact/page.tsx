import type { Metadata } from "next";
import { breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import ClinicEditorial from "@/components/ui/ClinicEditorial";
import ContactHero from "@/components/contact/ContactHero";
import EnquirySection from "@/components/contact/EnquirySection";
import Directions from "@/components/contact/Directions";

const title = "Contact Us in Ambattur";
const description =
  "Call, message or book a skin, hair or aesthetic consultation at Virtue Aesthetic Clinic in Ambattur, Chennai. Find directions and opening hours.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/contact", name: title, description, type: "ContactPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <ClinicEditorial page="reach">
        <ContactHero />
        <EnquirySection />
        <Directions />
      </ClinicEditorial>
    </>
  );
}
