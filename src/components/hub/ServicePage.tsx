import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findHubService, hubServiceEntries } from "@/data/hubs";
import type { HubContent, HubService } from "@/data/hubs/types";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import HubHero from "./HubHero";
import HubIntro from "./HubIntro";
import HubAssessment from "./HubAssessment";
import HubCards from "./HubCards";
import HubFaq from "./HubFaq";
import HubCta from "./HubCta";
import ServiceDetailSections from "./ServiceDetailSections";
import { findServiceDetail } from "@/data/service-details";
import type { ServiceDetail } from "@/data/service-details/types";
import { whatsappLinkFor } from "@/data/site";
import Words from "@/components/ui/Words";
import { hb } from "./hb";

/** Strip "[… verify]" notes from text that goes into metadata and structured data. */
const clean = (s: string) => s.replace(/\s*\[[^\]]+\]/g, "").trim();

const tints = ["linear-gradient(160deg,#B9D3CD,#5A8F87)", "linear-gradient(160deg,#F1E4D4,#D2A98F)", "linear-gradient(160deg,#E6EFED,#8DB8B0)"];

/** `generateStaticParams` for a hub's `[service]` route: one page per service in the hub's data file. */
export const serviceStaticParams = (hub: HubContent) => hubServiceEntries(hub).map(({ slug }) => ({ service: slug }));

/** Workbook title tag and description; `noindex` pages stay out of search until signed off. */
export const detailMetadata = (meta: NonNullable<ServiceDetail["meta"]>, path: string): Metadata => ({
  ...pageMetadata({ title: meta.title, description: meta.description, path, absoluteTitle: true }),
  ...(meta.noindex && { robots: { index: false, follow: true } }),
});

/** Structured data for a long-form page, following the brief's schema notes (see `ServiceDetail.schema`). */
export function detailJsonLd(
  detail: ServiceDetail,
  page: { path: string; name: string; description: string; crumbs: { name: string; path: string }[] },
) {
  const pageUrl = absoluteUrl(page.path);
  const sc = detail.schema ?? {};
  const type = sc.type ?? "procedure";
  const possibleTreatment = detail.blocks.flatMap((b) => {
    if (b.type !== "table" || !b.kicker.toLowerCase().startsWith("treatment")) return [];
    // Use the "Treatment" column when the first one only numbers the steps.
    const col = Math.max(0, b.headers.findIndex((h) => h.toLowerCase() === "treatment"));
    return b.rows.map((r) => ({ "@type": "MedicalTherapy", name: clean(r[col]) }));
  });
  const main =
    type === "none"
      ? undefined
      : {
          "@type": { procedure: "MedicalProcedure", condition: "MedicalCondition", service: "Service" }[type],
          "@id": `${pageUrl}#${type}`,
          name: sc.name ?? page.name,
          ...(sc.alternateName && { alternateName: sc.alternateName }),
          ...(type === "procedure" && sc.procedureType && { procedureType: `https://schema.org/${sc.procedureType}` }),
          ...(type === "condition" && possibleTreatment.length > 0 && { possibleTreatment }),
          ...(type === "service" && { serviceType: sc.serviceType ?? sc.name ?? page.name, provider: { "@id": absoluteUrl("/#clinic") } }),
          description: page.description,
          url: pageUrl,
        };
  const webPage = { ...webPageSchema({ path: page.path, name: page.name, description: page.description }), ...(main && { mainEntity: { "@id": main["@id"] } }) };
  return graph(
    webPage,
    breadcrumbSchema(page.crumbs),
    ...(main ? [main] : []),
    ...(sc.faq === false ? [] : [faqSchema(detail.faqs.map((f) => ({ q: f.q, a: clean(f.a) })), pageUrl)]),
  );
}

const truncate = (s: string, max = 158) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(" ", max - 1))}…`);

export function serviceMetadata(hub: HubContent, slug: string): Metadata {
  const s = findHubService(hub, slug);
  if (!s) return {};
  const meta = findServiceDetail(hub.path, slug)?.meta;
  if (meta) return detailMetadata(meta, `${hub.path}/${slug}`);
  return pageMetadata({
    title: s.metaTitle ?? `${s.title} in Ambattur`,
    description: truncate(clean(s.text)),
    path: `${hub.path}/${slug}`,
  });
}

function RelatedServices({ hub, current }: { hub: HubContent; current: HubService }) {
  const entries = hubServiceEntries(hub).filter((e) => e.service.title !== current.title);
  const sameGroup = entries.filter((e) => e.service.group === current.group);
  const related = (sameGroup.length > 0 ? sameGroup : entries).slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="kick">{sameGroup.length > 0 ? current.group : hub.name}</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            <Words text="Related Services" />
          </h2>
        </div>
        <div className={hb.grid3}>
          {related.map(({ slug, service: s }, i) => (
            <Link key={slug} href={`${hub.path}/${slug}`} className={hb.svc.card} data-track="related_service_click" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={hb.svc.media} style={{ background: tints[i % tints.length] }} role={s.image ? undefined : "img"} aria-label={s.image ? undefined : s.alt}>
                {s.image && <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" objectPosition="center 28%" />}
                <span className={hb.svc.tag}>{s.group}</span>
              </div>
              <div className={hb.svc.body}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={hb.svc.link}>
                  {s.cta} <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Link href={`${hub.path}#${hub.services.anchor}`} className="btn b2 rv" style={{ alignSelf: "flex-start", padding: "0 22px" }}>
          {hub.hero.servicesLabel}
        </Link>
      </div>
    </section>
  );
}

/** An individual service page, built from the service's entry in its hub data file plus the hub's shared sections. */
export default async function ServicePage({ hub, params }: { hub: HubContent; params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const s = findHubService(hub, slug);
  if (!s) notFound();

  const path = `${hub.path}/${slug}`;
  const pageUrl = absoluteUrl(path);
  const description = clean(s.text);
  const words = s.title.split(" ").map((w, i, all): [string, boolean?] => [w, i === all.length - 1 && all.length > 1]);
  const detail = findServiceDetail(hub.path, slug);
  const crumbs = [{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: hub.name, href: hub.path }, { label: s.title }];

  if (detail) {
    return (
      <>
        <JsonLd
          data={detailJsonLd(detail, {
            path,
            name: s.title,
            description: detail.meta ? detail.meta.description : description,
            crumbs: [
              { name: "Home", path: "/" },
              { name: "Treatments", path: "/treatments" },
              { name: hub.name, path: hub.path },
              { name: s.title, path },
            ],
          })}
        />
        <HubHero
          crumbs={crumbs}
          kicker={detail.hero.kicker}
          words={detail.hero.words}
          size={detail.hero.words.map(([w]) => w).join(" ").length > 26 ? 88 : 100}
          lead={detail.hero.lead}
          bookLabel={detail.hero.bookLabel}
          secondary={{ label: "Ask a Question on WhatsApp", href: whatsappLinkFor(s.title), whatsapp: true }}
          revline={hub.hero.revline}
          image={s.image}
          imageAlt={s.alt}
          tint={hub.hero.tint}
          chipKicker={hub.name}
          chipTitle={s.title}
          badge={detail.hero.badge}
        />
        <ServiceDetailSections d={detail} />
      </>
    );
  }

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: s.title, description }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
            { name: hub.name, path: hub.path },
            { name: s.title, path },
          ]),
          { "@type": "MedicalProcedure", "@id": `${pageUrl}#procedure`, name: s.title, description, url: pageUrl },
          faqSchema(
            hub.faqs.map((f) => ({ q: f.q, a: clean(f.a) })),
            pageUrl,
          ),
        )}
      />
      <HubHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: hub.name, href: hub.path }, { label: s.title }]}
        kicker={s.group}
        words={words}
        size={s.title.length > 28 ? 64 : 80}
        lead={s.text}
        bookLabel={hub.hero.bookLabel}
        secondary={{ label: "What to Expect", href: "#about" }}
        image={s.image}
        imageAlt={s.alt}
        tint={hub.hero.tint}
        chipKicker={hub.name}
        chipTitle={s.title}
        badge={hub.hero.badge}
      />
      <div id="about">
        <HubIntro
          kicker="Before you decide"
          title={`Is ${s.title} Right for You?`}
          paragraphs={[
            "Suitability depends on your concern, your skin or hair type, your medical history and any earlier treatments. The doctor assesses these first and explains whether this option, a different one, or no procedure at all is the better choice.",
            ...(s.tbc ? [s.tbc] : []),
          ]}
        />
      </div>
      <HubAssessment {...hub.assess} />
      <HubCards kicker={hub.expect.kicker} title={hub.expect.title} cards={hub.expect.cards} bookLabel={hub.hero.bookLabel} />
      <RelatedServices hub={hub} current={s} />
      <HubFaq title={hub.faqTitle} faqs={hub.faqs} />
      <HubCta title={`Discuss ${s.title} With a Doctor`} text={hub.cta.text} bookLabel={hub.hero.bookLabel} />
    </>
  );
}
