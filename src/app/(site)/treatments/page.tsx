import type { Metadata } from "next";
import { hubCategories, treatmentsHubFaqs, totalServices } from "@/data/treatments-hub";
import { BODY_CONTOURING_PATH, serviceIndex } from "@/data/hubs";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, liveUrl, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import HubHero from "@/components/hub/HubHero";
import HubIntro from "@/components/hub/HubIntro";
import HubFaq from "@/components/hub/HubFaq";
import HubCta from "@/components/hub/HubCta";
import TreatmentCategories from "@/components/treatments/TreatmentCategories";
import BrowseByConcern from "@/components/treatments/BrowseByConcern";

const title = "Skin, Hair & Aesthetic Treatments in Ambattur";
const description =
  "Browse skin & dermatology, hair & scalp, laser and skin rejuvenation treatments at Virtue Aesthetic Clinic, Ambattur — by category or by concern — and understand what to discuss during your consultation.";

export const metadata: Metadata = pageMetadata({
  title: "Skin, Hair & Aesthetic Treatments in Ambattur | Virtue",
  description: "Explore skin, hair, laser and aesthetic treatments at Virtue Aesthetic Clinic in Ambattur. Find the right service and arrange a dermatologist consultation.",
  path: "/treatments",
  absoluteTitle: true,
});

export default function TreatmentsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/treatments", name: title, description, type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
          ]),
          {
            "@type": "ItemList",
            "@id": `${absoluteUrl("/treatments")}#categories`,
            name: "Treatment categories at Virtue Aesthetic Clinic",
            itemListElement: [
              ...hubCategories.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.hub.name, description: c.text, url: liveUrl(c.hub.path) })),
              { "@type": "ListItem", position: hubCategories.length + 1, name: "Body Contouring", url: liveUrl(BODY_CONTOURING_PATH) },
            ],
          },
          faqSchema(treatmentsHubFaqs, absoluteUrl("/treatments")),
        )}
      />
      <HubHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments" }]}
        kicker="Explore Treatments at Virtue"
        words={[["Skin,"], ["Hair"], ["&"], ["Aesthetic", true], ["Treatments", true], ["in"], ["Ambattur"]]}
        size={86}
        lead="Browse treatment options by concern and understand what to discuss during your consultation."
        bookLabel="Book a Consultation"
        secondary={{ label: "Browse by Concern", href: "#browse-by-concern" }}
        image={{ src: "/images/treatments_hub/treatments-hero.jpg", alt: "Skin, hair and aesthetic treatment consultation at Virtue Clinic, Ambattur" }}
        imageAlt="Skin, hair and aesthetic treatment consultation at Virtue Clinic, Ambattur"
        tint="linear-gradient(120deg,#B9D3CD 0%,#6FA39B 60%,#316863 100%)"
        chipKicker="Treatments"
        chipTitle={`${hubCategories.length} categories · ${totalServices} services`}
        badge="Find yours in one click"
      />
      <HubIntro
        kicker="Start here"
        title="How Our Treatments Are Organised"
        paragraphs={[
          "Treatments at Virtue Aesthetic Clinic, Ambattur, are grouped into four categories, with Body Contouring offered as a separate service. Choose a category if you know the type of care you want. If you only know the concern, use Browse by Concern below.",
        ]}
        padding="90px 40px"
        after={
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a className="btn b2" href="#categories" style={{ padding: "0 22px" }}>
              I know the category
            </a>
            <a className="btn b1" href="#browse-by-concern" style={{ padding: "0 22px" }}>
              I only know my concern
            </a>
          </div>
        }
      />
      <TreatmentCategories />
      <BrowseByConcern hrefs={serviceIndex} />
      <HubFaq title="Questions About Choosing a Treatment" faqs={treatmentsHubFaqs} />
      <HubCta
        title="Not Sure Where to Start?"
        text="Book a consultation and describe your concern. The doctor will explain which of these options, if any, suits you."
        bookLabel="Book a Consultation"
        extraLink={{ label: "Meet Our Doctors →", href: "/#doctors" }}
      />
    </>
  );
}
