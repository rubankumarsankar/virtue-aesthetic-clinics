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
import Words from "@/components/ui/Words";
import { cx, sd, table } from "@/components/hub/sd";
import { hb } from "@/components/hub/hb";

const portrait = "relative aspect-[4/5] overflow-hidden rounded-[220px_220px_32px_32px] bg-mint shadow-[0_40px_80px_-40px_rgba(23,53,50,.5)]";
const listLink = "[&_a]:underline [&_a]:decoration-[1.5px] [&_a]:underline-offset-4";
/** Ticked treatment cards: light ones link in ink with a gold underline, the dark one in sand. */
const yesList = cx("p-7", listLink, "[&_a]:text-inherit [&_a]:decoration-gold [&_a:hover]:text-teal");
const noList = cx(listLink, "[&_a]:text-[#E9D3A8] [&_a]:decoration-[rgba(233,211,168,.5)] [&_li_span]:text-white");

export const metadata: Metadata = {
  ...pageMetadata({ title: d.meta.title, description: d.meta.description, path: DR_AKSHAYAA_PATH, absoluteTitle: true }),
  // Not published until Dr. Akshayaa JC approves the final text.
  ...(!DR_AKSHAYAA_APPROVED && { robots: { index: false, follow: true } }),
};

const head = (kicker: string, title: string, text?: string) => (
  <div className={cx(sd.head, "rv")}>
    <span className="kick">{kicker}</span>
    <h2 className="h2"><Words text={title} /></h2>
    {text && <p className={sd.sub}>{text}</p>}
  </div>
);

/** Ticked list of treatments, each linked to its page when one exists. */
function TreatmentList({ items, dark = false }: { items: [string, string?][]; dark?: boolean }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {items.map(([title, note]) => {
        const href = serviceIndex[title];
        return (
          <li key={title} className={cx("flex items-start gap-3.5 text-[16px] leading-[1.55]", dark && "text-[#E6EFED]")}>
            <span className={cx("-mt-0.5 grid size-[30px] flex-none place-items-center rounded-full", dark ? "bg-gold text-ink" : "bg-teal text-white")}>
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
          <nav aria-label="Breadcrumb" className={cx("f1", hb.crumbs)}>
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/doctors">Our Doctors</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{d.name}</span>
          </nav>
          <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] items-center gap-14 max-[960px]:grid-cols-[minmax(0,1fr)]">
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
                  <span key={b} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[14px] text-ink">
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
            <figure className="f2 m-0 max-[960px]:mx-auto max-[960px]:w-full max-[960px]:max-w-[420px]">
              <div className="relative">
                <div className={portrait}>
                  <Image
                    src={d.portrait ?? "/images/doctors/akshayaa-profile-illustration.webp"}
                    alt={d.portrait ? d.name : ""}
                    fill
                    sizes="(max-width: 460px) 100vw, (max-width: 960px) 420px, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-8 -left-6 flex flex-col gap-1 rounded-[20px] bg-white px-5 py-4 text-ink shadow-[0_20px_40px_-20px_rgba(23,53,50,.4)] max-[960px]:left-3">
                  <span className="font-body text-[12px] leading-none font-bold tracking-[.12em] text-[#8A6A48] uppercase">Consults in</span>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>{d.languages.join(" · ")}</span>
                  <span style={{ fontSize: 14, color: "#4A5F5C" }}>
                    <Tbc text={d.hours} />
                  </span>
                </div>
              </div>
              {!d.portrait && (
                <figcaption className="mt-2 text-center text-sm text-muted">AI-generated placeholder portrait</figcaption>
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className={cx("sec", sd.mist)} style={{ paddingBlock: 100 }}>
        <div className={cx("wrap", sd.side)}>
          <div className={cx(sd.sticky, sd.head, "rv")}>
            <span className="kick">In her words</span>
            <h2 className="h2"><Words text="How Dr. Akshayaa Plans Your Treatment" /></h2>
            <p className={sd.sub}>{d.quote}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {d.approach.map((a) => (
              <div key={a.title} className={cx(sd.cause, "rv")}>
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
        <div className={cx("wrap", sd.stack)}>
          {head(
            "At Virtue",
            "Treatments Dr. Akshayaa Provides",
            "She assesses, plans and performs the treatments below. Skin infections and skin diseases are treated under the dermatologist's supervision.",
          )}
          <div className={sd.grid(2)}>
            {d.performs.map((g) => (
              <div key={g.group} className={cx("rv flex flex-col gap-4 rounded-[28px] bg-white shadow-[inset_0_0_0_1.5px_var(--mint-2)]", yesList)}>
                <span className="kick">{g.group}</span>
                <TreatmentList items={g.items} />
              </div>
            ))}
          </div>
          <div className={cx("rv grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-8 rounded-[28px] bg-ink p-9 text-white max-[960px]:grid-cols-[minmax(0,1fr)]", noList)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="kick" style={{ color: "#D9B98A" }}>
                Assessment and planning
              </span>
              <h3 style={{ fontSize: 30, lineHeight: 1.1, fontWeight: 600 }}>Treatments she plans, performed by another clinician</h3>
            </div>
            <TreatmentList items={d.plans} dark />
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className={cx("sec", sd.mist)} style={{ paddingBlock: 100 }}>
        <div className={cx("wrap", sd.side)}>
          <div className={cx(sd.sticky, sd.head, "rv")}>
            <span className="kick">Qualifications</span>
            <h2 className="h2"><Words text="Education, Training and Experience" /></h2>
          </div>
          <div className="rv">
            <table className={table.table}>
              <tbody className={table.body}>
                {d.credentials.map(([k, v]) => (
                  <tr key={k} className={table.row}>
                    <td data-label={k} className={cx(table.td, k !== "" && table.label)} style={{ width: "34%" }}>
                      {k}
                    </td>
                    <td className={table.td}>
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
