import JsonLd from "@/components/seo/JsonLd";
import HubHero from "@/components/hub/HubHero";
import ServiceDetailSections from "@/components/hub/ServiceDetailSections";
import { detailJsonLd } from "@/components/hub/ServicePage";
import type { ServiceDetail } from "@/data/service-details/types";
import { clinic } from "@/data/site";

type ContouringDetail = ServiceDetail & { name: string; image: { src: string; alt: string } };

/** Standalone Body & Face Contouring page (no hub page): Home → Treatments → page. */
export default function ContouringPage({ d, path }: { d: ContouringDetail; path: string }) {
  return (
    <>
      <JsonLd
        data={detailJsonLd(d, {
          path,
          name: d.name,
          description: d.meta?.description ?? d.quick.text,
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
            { name: d.name, path },
          ],
        })}
      />
      <HubHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: d.name }]}
        kicker={d.hero.kicker}
        words={d.hero.words}
        size={d.hero.words.length > 4 ? 90 : 96}
        lead={d.hero.lead}
        bookLabel={d.hero.bookLabel}
        secondary={{ label: "Ask a Question on WhatsApp", href: clinic.whatsapp.href ?? "/contact", whatsapp: true }}
        image={d.image}
        imageAlt={d.image.alt}
        tint="linear-gradient(120deg,#F1E4D4 0%,#D9B98A 60%,#8A6A52 100%)"
        chipKicker="Body & Face Contouring"
        chipTitle={d.name}
        badge={d.hero.badge}
      />
      <ServiceDetailSections d={d} />
    </>
  );
}
