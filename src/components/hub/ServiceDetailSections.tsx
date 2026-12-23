import Link from "next/link";
import type { ReactNode } from "react";
import Photo from "@/components/ui/Photo";
import { CheckIcon } from "@/components/ui/Icons";
import { bodyContouring } from "@/data/body-contouring";
import { doubleChin } from "@/data/double-chin";
import { lipolysis } from "@/data/lipolysis";
import { BODY_CONTOURING_PATH, DOUBLE_CHIN_PATH, LIPOLYSIS_PATH, serviceCatalog, serviceIndex } from "@/data/hubs";
import type { DetailBlock, ServiceDetail } from "@/data/service-details/types";
import { Tbc } from "./Tbc";
import FaqList from "@/components/ui/FaqList";
import HubCta from "./HubCta";
import Words from "@/components/ui/Words";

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

function Head({ kicker, title, text, light, links }: { kicker: string; title: string; text?: string; light?: boolean; links?: Record<string, string> }) {
  return (
    <div className="rv sd-head">
      <span className="kick" style={light ? { color: "#D9B98A" } : undefined}>
        {kicker}
      </span>
      <h2 className="h2"><Words text={title} /></h2>
      {text && (
        <p className="sd-sub">
          <Linked text={text} links={links} />
        </p>
      )}
    </div>
  );
}

/** Text with the first occurrence of each mapped phrase linked to its service page; the rest goes through Tbc. */
function Linked({ text, links }: { text: string; links?: Record<string, string> }) {
  const hits = Object.entries(links ?? {})
    .map(([phrase, title]) => ({ phrase, href: serviceIndex[title], at: text.indexOf(phrase) }))
    .filter((h): h is { phrase: string; href: string; at: number } => Boolean(h.href) && h.at >= 0)
    .sort((a, b) => a.at - b.at);
  if (hits.length === 0) return <Tbc text={text} />;

  const out: ReactNode[] = [];
  let pos = 0;
  for (const h of hits) {
    if (h.at < pos) continue;
    if (h.at > pos) out.push(<Tbc key={`t${pos}`} text={text.slice(pos, h.at)} />);
    out.push(
      <Link key={h.phrase} href={h.href} data-track="related_service_click">
        {h.phrase}
      </Link>,
    );
    pos = h.at + h.phrase.length;
  }
  if (pos < text.length) out.push(<Tbc key={`t${pos}`} text={text.slice(pos)} />);
  return <>{out}</>;
}

function Table({ b }: { b: Extract<DetailBlock, { type: "table" }> }) {
  return (
    <table className="sd-tbl">
      <thead>
        <tr>
          {b.headers.map((h, i) => (
            <th key={`${h}-${i}`} scope="col">
              <Linked text={h.trim() || "Feature"} links={b.links} />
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
                      <Linked text={cell} links={b.links} />
                    </span>
                  ) : (
                    <Linked text={cell} links={b.links} />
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
              <Head kicker={b.kicker} title={b.title} text={b.text} links={b.links} />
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
          <Head kicker={b.kicker} title={b.title} text={b.text} links={b.links} />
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
            {b.items.map((t) => (
              <div key={t} className="sd-cause rv">
                <p>
                  <Linked text={t} links={b.links} />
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
            <h2 className="h2"><Words text={b.title} /></h2>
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
            <h2 className="h2"><Words text={b.title} /></h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {(Array.isArray(b.text) ? b.text : [b.text]).map((t) => (
              <p key={t}>
                <Linked text={t} links={b.links} />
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
            {/* Two steps sit side by side without the joining line. */}
            {b.steps.length !== 2 && (
              <div className="sd-line" aria-hidden="true">
                <i className="cv-grow" />
              </div>
            )}
            <div className={`sd-tl${b.steps.length === 2 ? " c2" : ""}`}>
              {b.steps.map((s, i) => (
                <div key={s.title} className="sd-step rv">
                  <span className={`sd-num${i === 0 ? " first" : ""}`} aria-hidden="true">
                    <i />
                  </span>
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
            <h2 className="h2"><Words text={b.title} /></h2>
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
            <h2 className="h2"><Words text={b.costTitle ?? "What Affects the Cost"} /></h2>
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
      <h2 className="h2"><Words text={title} /></h2>
      <p>{text}</p>
    </div>
  );
}

const contouringImages = new Map([
  [BODY_CONTOURING_PATH, bodyContouring.image],
  [DOUBLE_CHIN_PATH, doubleChin.image],
  [LIPOLYSIS_PATH, lipolysis.image],
]);

/** Quick answer card, the page's content sections (alternating white / mist), related links, FAQ rows and the CTA. */
export default function ServiceDetailSections({ d }: { d: ServiceDetail }) {
  const related = d.related.flatMap((title) => {
    const href = serviceIndex[title];
    if (!href) return [];

    const image = contouringImages.get(href);
    if (image) {
      return [{ title, href, group: "Body & Face Contouring", image }];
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
                <Words text={d.quick.title} />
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
              <h2 className="h2"><Words text="Related Treatments" /></h2>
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
              <Words text={d.faqTitle} />
            </h2>
          </div>
          <FaqList
            groupName="service-faq-accordion"
            faqs={d.faqs.map((f) => ({ q: f.q, a: <Tbc text={f.a} /> }))}
          />
        </div>
      </section>

      <HubCta title={d.cta.title} text={d.cta.text} bookLabel={d.hero.bookLabel} trackLocation="service_cta" />
    </>
  );
}
