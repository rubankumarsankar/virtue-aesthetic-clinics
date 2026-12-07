import type { Metadata } from "next";
import type { HubContent } from "@/data/hubs/types";
import { serviceHref } from "@/data/hubs/types";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, liveUrl, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import HubHero from "./HubHero";
import HubIntro from "./HubIntro";
import HubServices from "./HubServices";
import HubAssessment from "./HubAssessment";
import HubConsult from "./HubConsult";
import HubCards from "./HubCards";
import HubApproach from "./HubApproach";
import HubFaq from "./HubFaq";
import HubCta from "./HubCta";

/** Strip "[… verify]" notes from text that goes into structured data. */
const clean = (s: string) => s.replace(/\s*\[[^\]]+\]/g, "").trim();

export const hubMetadata = (h: HubContent): Metadata => pageMetadata({ title: h.meta.title, description: h.meta.description, path: h.path });

/** A treatment category hub page, fully driven by its data file. */
export default function HubPage({ hub: h }: { hub: HubContent }) {
  const pageUrl = absoluteUrl(h.path);
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: h.path, name: h.meta.title, description: h.meta.description, type: "CollectionPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
            { name: h.name, path: h.path },
          ]),
          {
            "@type": "ItemList",
            "@id": `${pageUrl}#services`,
            name: `${h.name} services`,
            itemListElement: h.services.items.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "MedicalProcedure", name: s.title, description: clean(s.text), url: liveUrl(serviceHref(h.path, s.title, s.slug)) },
            })),
          },
          faqSchema(
            h.faqs.map((f) => ({ q: f.q, a: clean(f.a) })),
            pageUrl,
          ),
        )}
      />
      <HubHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: h.name }]}
        kicker={h.hero.kicker}
        words={h.hero.words}
        size={h.hero.size}
        lead={h.hero.lead}
        bookLabel={h.hero.bookLabel}
        secondary={{ label: h.hero.servicesLabel, href: `#${h.services.anchor}` }}
        revline={h.hero.revline}
        image={h.hero.image}
        imageAlt={h.hero.imageAlt}
        tint={h.hero.tint}
        chipKicker={h.hero.chipKicker}
        chipTitle={h.hero.chipTitle}
        badge={h.hero.badge}
        variant={h.hero.variant}
        glass={h.hero.glass}
        specs={h.hero.specs}
        mosaic={h.hero.mosaic}
        orbit={h.hero.orbit}
        stats={{ count: h.services.items.length, groups: h.services.groups }}
      />
      <HubIntro kicker={h.intro.kicker} title={h.intro.title} paragraphs={h.intro.paragraphs} />
      <HubServices hubPath={h.path} {...h.services} />
      <HubAssessment {...h.assess} />
      <HubConsult steps={h.consult} bookLabel={h.hero.bookLabel} />
      <HubCards kicker={h.expect.kicker} title={h.expect.title} cards={h.expect.cards} bookLabel={h.hero.bookLabel} />
      <HubApproach title={h.approach.title} text={h.approach.text} />
      <HubFaq
        kicker="Common questions"
        title={h.faqTitle}
        faqs={h.faqs}
        note="Still unsure? Ask during your consultation. The doctor can explain what applies to you."
      />
      <HubCta title={h.cta.title} text={h.cta.text} bookLabel={h.hero.bookLabel} />
    </>
  );
}
