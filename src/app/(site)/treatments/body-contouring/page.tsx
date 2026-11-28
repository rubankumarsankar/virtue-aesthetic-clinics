import type { Metadata } from "next";
import type { ReactNode } from "react";
import { bodyContouring as bc } from "@/data/body-contouring";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Photo from "@/components/ui/Photo";
import { AlertIcon, CheckIcon, ClockIcon, CloseIcon } from "@/components/ui/Icons";
import HubHero from "@/components/hub/HubHero";
import HubIntro from "@/components/hub/HubIntro";
import HubCards from "@/components/hub/HubCards";
import HubFaq from "@/components/hub/HubFaq";
import HubCta from "@/components/hub/HubCta";
import { LabelledLine, Tbc } from "@/components/hub/Tbc";

const PATH = "/treatments/body-contouring";
const IMAGE = { src: "/images/treatments_hub/body-contouring.png", alt: "Body contouring consultation at Virtue Aesthetic Clinic" };

export const metadata: Metadata = pageMetadata({ title: bc.meta.title, description: bc.meta.description, path: PATH });

const clean = (s: string) => s.replace(/\s*\[[^\]]+\]/g, "").trim();

type Tone = "yes" | "no" | "neutral";
const toneIcon: Record<Tone, ReactNode> = {
  yes: <CheckIcon size={14} />,
  no: <CloseIcon size={14} strokeWidth={2.6} />,
  neutral: <ClockIcon size={14} />,
};

function CheckList({ items, tone }: { items: string[]; tone: Tone }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <span className="hb-ib">{toneIcon[tone]}</span>
          <span>
            <Tbc text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const sectionHead = (kicker: string, title: string, size = 52) => (
  <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 820 }}>
    <span className="kick">{kicker}</span>
    <h2 className="h2" style={{ fontSize: size, lineHeight: 1.02, fontWeight: 600 }}>
      {title}
    </h2>
  </div>
);

export default function BodyContouringPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: PATH, name: bc.meta.title, description: bc.meta.description }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
            { name: "Body Contouring", path: PATH },
          ]),
          { "@type": "MedicalProcedure", name: "Body Contouring", procedureType: "https://schema.org/NoninvasiveProcedure", description: clean(bc.intro[0]), url: absoluteUrl(PATH) },
          faqSchema(
            bc.faqs.map((f) => ({ q: f.q, a: clean(f.a) })).filter((f) => f.a),
            absoluteUrl(PATH),
          ),
        )}
      />

      <HubHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: "Body Contouring" }]}
        kicker={bc.hero.kicker}
        words={[["Body"], ["Contouring", true], ["in"], ["Ambattur"]]}
        size={96}
        lead={bc.hero.lead}
        bookLabel={bc.hero.bookLabel}
        secondary={{ label: "Am I Suitable?", href: "#suitability" }}
        image={IMAGE}
        imageAlt={IMAGE.alt}
        tint="linear-gradient(120deg,#F6EDE2 0%,#D2A98F 60%,#8A6A52 100%)"
        chipKicker="Standalone service"
        chipTitle="Non-surgical"
        badge="Not a weight-loss treatment"
      />

      <HubIntro kicker="The treatment" title="What Is Body Contouring?" paragraphs={bc.intro} padding="100px 60px" />

      {/* CAN / CANNOT */}
      <section className="sec" style={{ paddingBlock: "60px 110px" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {sectionHead("Realistic expectations", "What Body Contouring Can and Cannot Do")}
          <div className="hb-grid3">
            <div className="hb-ccan yes rv">
              <span className="kick">It can</span>
              <CheckList items={bc.can} tone="yes" />
            </div>
            <div className="hb-ccan no rv">
              <span className="kick" style={{ color: "#D9B98A" }}>
                It cannot
              </span>
              <CheckList items={bc.cannot} tone="no" />
            </div>
            <div className="hb-ccan neutral rv">
              <span className="kick" style={{ color: "#8A6A52" }}>
                Keep in mind
              </span>
              <CheckList items={bc.keepInMind} tone="neutral" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
        <div className="wrap hb-assess" style={{ gridTemplateColumns: "minmax(0, .85fr) minmax(0, 1.15fr)" }}>
          <div className="rv" style={{ position: "relative", height: 460 }}>
            <div className="img" style={{ position: "absolute", inset: 0, borderRadius: 32, background: "linear-gradient(160deg,#F6EDE2,#D2A98F)" }}>
              <Photo src={IMAGE.src} alt="Body contouring treatment room at Virtue Aesthetic Clinic" sizes="(max-width: 960px) 100vw, 520px" objectPosition="72% center" />
            </div>
          </div>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">The technology</span>
            <h2 className="h2" style={{ fontSize: 50, lineHeight: 1.02, fontWeight: 600 }}>
              How the Treatment Works
            </h2>
            {bc.how.map((t) => (
              <p key={t} style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
                <Tbc text={t} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* SUITABILITY */}
      <section id="suitability" className="sec" style={{ paddingBlock: 110 }}>
        <div className="wrap hb-grid2">
          <div className="hb-ccan yes rv" style={{ padding: 40 }}>
            <span className="kick">Suitability</span>
            <h2 className="h2" style={{ fontSize: 42, lineHeight: 1.05, fontWeight: 600 }}>
              Who May Be Suitable?
            </h2>
            <p style={{ fontSize: 16, color: "#4A5F5C" }}>You may be a good candidate if:</p>
            <CheckList items={bc.suitable} tone="yes" />
          </div>
          <div className="hb-ccan no rv" style={{ padding: 40 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              Not suitable
            </span>
            <h2 className="h2" style={{ fontSize: 42, lineHeight: 1.05, fontWeight: 600, color: "#fff" }}>
              When Body Contouring Is Not Suitable
            </h2>
            <p style={{ fontSize: 16, color: "#C9DBD7" }}>Treatment may not be suitable, or may need to be postponed, if you:</p>
            <CheckList items={bc.notSuitable} tone="no" />
            <p style={{ fontSize: 15, color: "#fff", fontWeight: 500, paddingTop: 6 }}>Tell the doctor about all medicines, implants, IUDs and past surgeries in the area.</p>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {sectionHead("Your visit", "What Happens at Your Visit")}
          <div className="hb-steps">
            <div className="hb-sline" aria-hidden="true">
              <i />
            </div>
            <ol className="hb-grid3" style={{ listStyle: "none", margin: 0, padding: 0, position: "relative" }}>
              {bc.visit.map((s, i) => (
                <li key={s.title} className="hb-vstep rv">
                  <span className={`hb-snum${i === 0 ? " first" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>
                    <Tbc text={s.text} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SESSIONS */}
      <HubCards kicker="After treatment" title="Sessions, Results and Recovery" cards={bc.sessions} columns={3} background="#fff" ring />

      {/* RISKS + AFTERCARE + COST */}
      <section className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
        <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, .85fr)", gap: 40, alignItems: "start" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">Safety</span>
            <h2 className="h2" style={{ fontSize: 50, lineHeight: 1.02, fontWeight: 600 }}>
              Risks and Side Effects
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A5F5C" }}>{bc.risksIntro}</p>
            {bc.risks.map((r) => (
              <div key={r} className="hb-risk">
                <span className="hb-rk">
                  <AlertIcon size={18} />
                </span>
                <p>
                  <LabelledLine text={r} />
                </p>
              </div>
            ))}
            <p style={{ fontSize: 14.5, lineHeight: 1.6 }}>
              <Tbc text={bc.risksNote} />
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="hb-ccan yes rv" style={{ padding: 36 }}>
              <span className="kick">After your session</span>
              <h2 className="h2" style={{ fontSize: 38, lineHeight: 1.05, fontWeight: 600 }}>
                Aftercare
              </h2>
              <CheckList items={bc.aftercare} tone="yes" />
            </div>
            <div className="hb-ccan no rv" style={{ padding: 36 }}>
              <span className="kick" style={{ color: "#D9B98A" }}>
                Pricing
              </span>
              <h2 className="h2" style={{ fontSize: 38, lineHeight: 1.05, fontWeight: 600, color: "#fff" }}>
                What Affects the Cost
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#C9DBD7" }}>
                <Tbc text={bc.cost} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <HubFaq title="Frequently Asked Questions About Body Contouring" faqs={bc.faqs} />
      <HubCta title={bc.cta.title} text={bc.cta.text} bookLabel={bc.hero.bookLabel} />
    </>
  );
}

