import Link from "next/link";
import type { ReactNode } from "react";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import { CheckIcon } from "@/components/ui/Icons";
import { BODY_CONTOURING_PATH, serviceCatalog, serviceIndex } from "@/data/hubs";
import type { DetailBlock, ServiceDetail } from "@/data/service-details/types";
import { Tbc } from "./Tbc";

const pad2 = (n: number) => String(n).padStart(2, "0");
const tagLabel = { rx: "Prescription", ic: "In-clinic" } as const;

function Ticks({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <span className="sd-ib">
            <CheckIcon size={16} />
          </span>
          <span>
            <Tbc text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Head({ kicker, title, text, light }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="rv sd-head">
      <span className="kick" style={light ? { color: "#D9B98A" } : undefined}>
        {kicker}
      </span>
      <h2 className="h2">{title}</h2>
      {text && <p className="sd-sub">{text}</p>}
    </div>
  );
}

function Table({ b }: { b: Extract<DetailBlock, { type: "table" }> }) {
  return (
    <table className="sd-tbl">
      <thead>
        <tr>
          {b.headers.map((h, i) => (
            <th key={`${h}-${i}`} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {b.rows.map((row, r) => (
          <tr key={row[0]}>
            {row.map((cell, c) => {
              const tag = c === 0 ? b.tags?.[r] : undefined;
              const dot = c === 0 ? b.dots?.[r] : undefined;
              return (
                <td key={c} data-label={b.headers[c]}>
                  {tag && (
                    <>
                      <span className={`sd-tag ${tag}`}>{tagLabel[tag]}</span>
                      <br />
                    </>
                  )}
                  {dot ? (
                    <span className="sd-dot">
                      <i aria-hidden="true" style={{ width: dot[1], height: dot[1], background: dot[0] }} />
                      <Tbc text={cell} />
                    </span>
                  ) : (
                    <Tbc text={cell} />
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ b }: { b: DetailBlock }): ReactNode {
  switch (b.type) {
    case "table":
      if (b.side) {
        return (
          <div className="sd-side">
            <div className="sd-sticky">
              <Head kicker={b.kicker} title={b.title} text={b.text} />
            </div>
            <div className="rv">
              <Table b={b} />
              {b.note && <p className="sd-note">{b.note}</p>}
            </div>
          </div>
        );
      }
      return (
        <div className="sd-stack">
          <Head kicker={b.kicker} title={b.title} text={b.text} />
          <div className="rv">
            <Table b={b} />
          </div>
          {b.note && <p className="sd-note rv">{b.note}</p>}
        </div>
      );
    case "grid":
      return (
        <div className="sd-stack">
          <Head kicker={b.kicker} title={b.title} />
          <div className={`sd-grid c${b.cols ?? 3}`}>
            {b.items.map((t, i) => (
              <div key={t} className="sd-cause rv">
                <span className="sd-cn">{pad2(i + 1)}</span>
                <p>
                  <Tbc text={t} />
                </p>
              </div>
            ))}
          </div>
          {b.note && (
            <p className="sd-note rv">
              <Tbc text={b.note} />
            </p>
          )}
        </div>
      );
    case "panel":
      return (
        <div className="sd-panel rv">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              {b.kicker}
            </span>
            <h2 className="h2">{b.title}</h2>
            {b.intro && <p className="sd-panel-p">{b.intro}</p>}
          </div>
          <div>
            <Ticks items={b.items} />
            {b.note && (
              <p className="sd-panel-p" style={{ paddingTop: 14 }}>
                <Tbc text={b.note} />
              </p>
            )}
          </div>
        </div>
      );
    case "callout":
      return (
        <div className="sd-callout rv">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="kick">{b.kicker}</span>
            <h2 className="h2">{b.title}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {(Array.isArray(b.text) ? b.text : [b.text]).map((t) => (
              <p key={t}>
                <Tbc text={t} />
              </p>
            ))}
          </div>
        </div>
      );
    case "timeline":
      return (
        <div className="sd-stack">
          <Head kicker={b.kicker} title={b.title} />
          <div style={{ position: "relative" }}>
            <div className="sd-line" aria-hidden="true">
              <i className="cv-grow" />
            </div>
            <div className="sd-tl">
              {b.steps.map((s, i) => (
                <div key={s.title} className="sd-step rv">
                  <span className={`sd-num${i === 0 ? " first" : ""}`}>{pad2(i + 1)}</span>
                  <h3>{s.title}</h3>
                  {s.text && (
                    <p>
                      <Tbc text={s.text} />
                    </p>
                  )}
                  {s.items && (
                    <div className="sd-step-list">
                      <Ticks items={s.items} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "care":
      return (
        <div className="sd-care">
          <div className="sd-yes rv">
            <span className="kick">{b.kicker}</span>
            <h2 className="h2">{b.title}</h2>
            <Ticks items={b.items} />
          </div>
          <CostCard text={b.cost} title={b.costTitle} />
        </div>
      );
    case "cost":
      return (
        <div className="sd-panel rv">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              Pricing
            </span>
            <h2 className="h2">{b.costTitle ?? "What Affects the Cost"}</h2>
          </div>
          <p className="sd-panel-p" style={{ fontSize: 17 }}>
            {b.text}
          </p>
        </div>
      );
  }
}

function CostCard({ text, title = "What Affects the Cost" }: { text: string; title?: string }) {
  return (
    <div className="sd-no rv">
      <span className="kick" style={{ color: "#D9B98A" }}>
        Pricing
      </span>
      <h2 className="h2">{title}</h2>
      <p>{text}</p>
    </div>
  );
}

/** Quick answer card, the page's content sections (alternating white / mist), related links, FAQ rows and the CTA. */
export default function ServiceDetailSections({ d }: { d: ServiceDetail }) {
  const related = d.related.flatMap((title) => {
    const href = serviceIndex[title];
    if (!href) return [];

    if (href === BODY_CONTOURING_PATH) {
      return [{
        title,
        href,
        group: "Body & Face Contouring",
        image: {
          src: "/images/generated/body-contouring.png",
          alt: "Clinician showing a non-surgical body contouring device to a patient",
        },
      }];
    }

    const service = serviceCatalog[title];
    return service?.image ? [{ title, href, group: service.group, image: service.image }] : [];
  });
  return (
    <>
      <section id="about" className="sec" style={{ paddingBlock: "20px 90px" }}>
        <div className="wrap">
          <div className="sd-qa rv">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="kick">Quick answer</span>
              <h2 className="h2" style={{ fontSize: 44, lineHeight: 1.05 }}>
                {d.quick.title}
              </h2>
              <p className="sd-qa-p">{d.quick.text}</p>
            </div>
            <div className="sd-qa-box">
              <ul>
                {d.quick.points.map((p) => (
                  <li key={p}>
                    <span className="sd-ib">
                      <CheckIcon size={16} />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {d.blocks.map((b, i) => {
        const mist = (i % 2 === 0) === Boolean(d.startMist);
        return (
          <section key={i} className={`sec sd-sec${mist ? " sd-mist" : ""}`} style={{ paddingBlock: b.type === "cost" ? 90 : 100 }}>
            <div className="wrap">
              <Block b={b} />
            </div>
          </section>
        );
      })}

      {related.length > 0 && (
        <section className="sec sd-related-sec">
          <div className="wrap sd-related-wrap">
            <div className="rv sd-related-head">
              <span className="kick">Continue exploring</span>
              <h2 className="h2">Related Treatments</h2>
            </div>
            <nav className="sd-related" aria-label="Related treatments">
              {related.map((item) => (
                <Link key={item.title} href={item.href} data-track="related_service_click" className="sd-related-card">
                  <span className="img sd-related-media">
                    <Photo src={item.image.src} alt={item.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px" />
                  </span>
                  <span className="sd-related-copy">
                    <small>{item.group}</small>
                    <strong>{item.title}</strong>
                    <span>Explore treatment <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
      )}

      <section id="faqs" className="sec" style={{ paddingBlock: "90px 110px" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 860 }}>
            <span className="kick">FAQs</span>
            <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02 }}>
              {d.faqTitle}
            </h2>
          </div>
          <div style={{ borderBottom: "1px solid #DCE9E6" }}>
            {d.faqs.map((f) => (
              <div key={f.q} className="faq rv">
                <h3 style={{ fontSize: 26, lineHeight: 1.2 }}>{f.q}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A5F5C" }}>
                  <Tbc text={f.a} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 16px 16px" }}>
        <div className="hb-cta rv">
          <div className="hb-pulse" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, maxWidth: 840, margin: "0 auto" }}>
            <span className="kick" style={{ color: "#F1E4D4" }}>
              Next step
            </span>
            <h2 className="h2" style={{ fontSize: "clamp(38px, 4.6vw, 58px)", lineHeight: 1, color: "#fff" }}>
              {d.cta.title}
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: "#E6EFED" }}>{d.cta.text}</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, paddingTop: 6 }}>
              <BookButton variant="b3" trackLocation="service_cta">
                {d.hero.bookLabel}
              </BookButton>
              <Link className="btn hb-cta-ghost" href="/contact">
                Contact the Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
