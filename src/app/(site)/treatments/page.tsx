import type { Metadata } from "next";
import {
  bodyContouringCard,
  concernRows,
  hubCategories,
  interimTreatmentUrls,
  totalServices,
  treatmentsHubFaqs,
  treatmentUrls,
} from "@/data/treatments-hub";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, isLiveRoute, liveUrl, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import HubHero from "@/components/hub/HubHero";
import HubIntro from "@/components/hub/HubIntro";
import HubFaq from "@/components/hub/HubFaq";
import HubCta from "@/components/hub/HubCta";
import TreatmentCategories from "@/components/treatments/TreatmentCategories";
import BrowseByConcern from "@/components/treatments/BrowseByConcern";
import TreatmentsBento from "@/components/treatments/TreatmentsBento";

const title = "Skin, Hair & Aesthetic Treatments in Ambattur";
const description =
  "Explore skin, hair, laser and aesthetic treatments at Virtue Aesthetic Clinic in Ambattur. Find the right service and arrange a dermatologist consultation.";
const heroAlt = "Skin hair and aesthetic treatment consultation at Virtue Clinic Ambattur";
/** Quick links under the hero; each jumps to Browse by Concern. */
const popularConcerns = ["Pimples", "Acne scars", "Dark spots", "Hair fall", "Fine lines", "Double chin"];

export const metadata: Metadata = pageMetadata({
  title: "Skin, Hair & Aesthetic Treatments in Ambattur | Virtue",
  description,
  path: "/treatments",
  absoluteTitle: true,
});

/**
 * Treatment name → URL, only for pages that are built (brief URL first, then an interim URL for renamed services).
 * Names without a built page render as plain text, so the page never links to a 404.
 */
function resolveTreatmentHrefs(): Record<string, string> {
  const names = new Set([
    ...hubCategories.flatMap((c) => [...c.includes, ...c.hub.services.items.map((s) => s.title)]),
    ...bodyContouringCard.includes,
    ...concernRows.flatMap((r) => [r.start, ...r.related]),
  ]);
  const hrefs: Record<string, string> = {};
  for (const name of names) {
    const href = [treatmentUrls[name], interimTreatmentUrls[name]].find((u) => u && isLiveRoute(u));
    if (href) hrefs[name] = href;
  }
  return hrefs;
}

export default function TreatmentsPage() {
  const hrefs = resolveTreatmentHrefs();
  const doctorsHref = isLiveRoute("/doctors") ? "/doctors" : "/#doctors";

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
              ...hubCategories.map((c) => ({ name: c.hub.name, description: c.text, url: liveUrl(c.hub.path) })),
              ...bodyContouringCard.includes.map((name) => ({ name, url: liveUrl(treatmentUrls[name] ?? "") })),
            ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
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
        image={{ src: "/images/treatments_hub/treatments-hero.jpg", alt: heroAlt }}
        imageAlt={heroAlt}
        tint="linear-gradient(120deg,#B9D3CD 0%,#6FA39B 60%,#316863 100%)"
        chipKicker="Treatments"
        chipTitle={`${hubCategories.length} categories · ${totalServices} services`}
        badge="Find yours in one click"
        variant="center"
        below={<TreatmentsBento image={{ src: "/images/treatments_hub/treatments-hero.jpg", alt: heroAlt }} />}
      >
        <div className="cv-qrow" style={{ justifyContent: "center" }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "#5F7471" }}>Popular concerns</span>
          {popularConcerns.map((c) => (
            <a key={c} className="cv-qc" href="#browse-by-concern">
              {c}
            </a>
          ))}
        </div>
      </HubHero>
      <HubIntro
        kicker="Start here"
        title="How Our Treatments Are Organised"
        paragraphs={[
          "Treatments at Virtue Aesthetic Clinic, Ambattur, are grouped into four categories, with Body Contouring, Lipolysis and Double Chin Reduction offered as standalone body and face contouring services. Choose a category if you know the type of care you want. If you only know the concern, use Browse by Concern below.",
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
      <TreatmentCategories hrefs={hrefs} />
      <BrowseByConcern hrefs={hrefs} />
      <HubFaq title="Questions About Choosing a Treatment" faqs={treatmentsHubFaqs} />
      <HubCta
        title="Not Sure Where to Start?"
        text="Book a consultation and describe your concern. The doctor will explain which of these options, if any, suits you."
        bookLabel="Book a Consultation"
        extraLink={{ label: "Meet Our Doctors →", href: doctorsHref }}
      />
    </>
  );
}
