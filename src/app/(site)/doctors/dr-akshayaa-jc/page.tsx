import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import BookButton from "@/components/booking/BookButton";
import HubCta from "@/components/hub/HubCta";
import { Tbc } from "@/components/hub/Tbc";
import JsonLd from "@/components/seo/JsonLd";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { DR_AKSHAYAA_APPROVED, DR_AKSHAYAA_PATH, drAkshayaa as d } from "@/data/doctor-akshayaa";
import { serviceIndex } from "@/data/hubs";
import { clinic } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: d.meta.title, description: d.meta.description, path: DR_AKSHAYAA_PATH, absoluteTitle: true }),
  // Not published until Dr. Akshayaa JC approves the final text.
  ...(!DR_AKSHAYAA_APPROVED && { robots: { index: false, follow: true } }),
};

const head = (kicker: string, title: string, text?: string) => (
  <div className="sd-head rv">
    <span className="kick">{kicker}</span>
    <h2 className="h2">{title}</h2>
    {text && <p className="sd-sub">{text}</p>}
  </div>
);

/** Ticked list of treatments, each linked to its page when one exists. */
function TreatmentList({ items }: { items: [string, string?][] }) {
  return (
    <ul>
      {items.map(([title, note]) => {
        const href = serviceIndex[title];
        return (
          <li key={title}>
            <span className="hb-ib">
              <CheckIcon size={16} />
            </span>
            <span>
              {href ? <Link href={href}>{title}</Link> : title}
              {note && ` ${note}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function DrAkshayaaPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: DR_AKSHAYAA_PATH, name: d.meta.title, description: d.meta.description, type: "ProfilePage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: d.name, path: DR_AKSHAYAA_PATH },
          ]),
          {
            // BDS, not a medical degree: Person only, never Physician.
            "@type": "Person",
            "@id": absoluteUrl(`${DR_AKSHAYAA_PATH}#person`),
            name: d.name,
            jobTitle: d.jobTitle,
            alumniOf: { "@type": "CollegeOrUniversity", name: d.alumniOf },
            knowsLanguage: d.languages,
            worksFor: { "@id": absoluteUrl("/#clinic") },
            url: absoluteUrl(DR_AKSHAYAA_PATH),
          },
        )}
      />

      {/* HERO */}
      <section className="sec" style={{ paddingBlock: "40px 80px" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <nav aria-label="Breadcrumb" className="hb-crumbs f1">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/doctors">Our Doctors</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{d.name}</span>
          </nav>
          <div className="dp-hero">
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <span className="kick f1">Doctor profile · Virtue Aesthetic Clinic, Ambattur</span>
              <h1 className="h1" style={{ fontSize: "clamp(48px, 6.4vw, 92px)", lineHeight: 0.98 }}>
                <span className="w">
                  <span>Dr.</span>
                </span>{" "}
                <span className="w">
                  <span style={{ animationDelay: ".08s", fontStyle: "italic", color: "#316863" }}>Akshayaa</span>
                </span>{" "}
                <span className="w">
                  <span style={{ animationDelay: ".16s" }}>JC</span>
                </span>
              </h1>
              <p className="f2" style={{ fontSize: 22, lineHeight: 1.45 }}>
                <Tbc text={d.title} />
              </p>
              <p className="f2" style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C", maxWidth: 620 }}>
                {d.summary}
              </p>
              <div className="f2" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {d.badges.map((b) => (
                  <span key={b} className="dp-badge">
                    <CheckIcon size={16} />
                    {b}
                  </span>
                ))}
              </div>
              <div className="f2" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
                <BookButton trackLocation="doctor_profile">Book a Consultation</BookButton>
                <a className="btn b2" href={clinic.whatsapp.href ?? "/contact"}>
                  Ask a Question on WhatsApp{" "}
                  <span className="bi">
                    <WhatsAppIcon size={16} />
                  </span>
                </a>
              </div>
            </div>
            <div className="f2" style={{ position: "relative" }}>
              {d.portrait ? (
                <div className="dp-portrait">
                  <Image src={d.portrait} alt={`Dr. Akshayaa JC, aesthetic doctor at Virtue Aesthetic Clinic`} fill sizes="(max-width: 960px) 100vw, 480px" style={{ objectFit: "cover", objectPosition: "center top" }} />
                </div>
              ) : (
                <div role="img" aria-label={`Professional headshot of ${d.name} pending`} className="dp-portrait">
                  <span aria-hidden="true">AJ</span>
                </div>
              )}
              <div className="dp-langs">
                <span className="dp-langs-k">Consults in</span>
                <span style={{ fontSize: 16, fontWeight: 600 }}>{d.languages.join(" · ")}</span>
                <span style={{ fontSize: 14, color: "#4A5F5C" }}>
                  <Tbc text={d.hours} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="sec sd-mist" style={{ paddingBlock: 100 }}>
        <div className="wrap sd-side">
          <div className="sd-sticky sd-head rv">
            <span className="kick">In her words</span>
            <h2 className="h2">How Dr. Akshayaa Plans Your Treatment</h2>
            <p className="sd-sub">{d.quote}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {d.approach.map((a, i) => (
              <div key={a.title} className="sd-cause rv">
                <span className="sd-cn">{String(i + 1).padStart(2, "0")}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 6 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 600 }}>{a.title}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: "#4A5F5C", paddingTop: 0 }}>{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="sec" style={{ paddingBlock: 100 }}>
        <div className="wrap sd-stack">
          {head(
            "At Virtue",
            "Treatments Dr. Akshayaa Provides",
            "She assesses, plans and performs the treatments below. Skin infections and skin diseases are treated under the dermatologist's supervision.",
          )}
          <div className="sd-grid c2">
            {d.performs.map((g) => (
              <div key={g.group} className="hb-ccan yes dp-list rv">
                <span className="kick">{g.group}</span>
                <TreatmentList items={g.items} />
              </div>
            ))}
          </div>
          <div className="hb-ccan no dp-list dp-plans rv">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick" style={{ color: "#D9B98A" }}>
                Assessment and planning
              </span>
              <h3 style={{ fontSize: 30, lineHeight: 1.1, fontWeight: 600 }}>Treatments she plans, performed by another clinician</h3>
            </div>
            <TreatmentList items={d.plans} />
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="sec sd-mist" style={{ paddingBlock: 100 }}>
        <div className="wrap sd-side">
          <div className="sd-sticky sd-head rv">
            <span className="kick">Qualifications</span>
            <h2 className="h2">Education, Training and Experience</h2>
          </div>
          <div className="rv">
            <table className="sd-tbl">
              <tbody>
                {d.credentials.map(([k, v]) => (
                  <tr key={k}>
                    <td data-label={k} style={{ width: "34%" }}>
                      {k}
                    </td>
                    <td>
                      <Tbc text={v} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HubCta title={d.cta.title} text={d.cta.text} bookLabel="Book a Consultation" />
    </>
  );
}
