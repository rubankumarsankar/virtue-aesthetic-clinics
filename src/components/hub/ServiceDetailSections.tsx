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
import { cx, sd, table, ticks, type TickTone } from "./sd";

const tagLabel = { rx: "Prescription", ic: "In-clinic" } as const;

function Ticks({ items, tone }: { items: string[]; tone: TickTone }) {
  return (
    <ul className={ticks.list(tone)}>
      {items.map((t) => (
        <li key={t} className={ticks.item(tone)}>
          <span className={ticks.icon(tone)}>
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
    <div className={cx("rv", sd.head)}>
      <span className={cx("kick", light && "text-[#D9B98A]")}>
        {kicker}
      </span>
      <h2 className="h2"><Words text={title} /></h2>
      {text && (
        <p className={sd.sub}>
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
    <table className={table.table}>
      <thead className={table.head}>
        <tr>
          {b.headers.map((h, i) => (
            <th key={`${h}-${i}`} scope="col" className={table.th}>
              <Linked text={h.trim() || "Feature"} links={b.links} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody className={table.body}>
        {b.rows.map((row, r) => (
          <tr key={row[0]} className={table.row}>
            {row.map((cell, c) => {
              const tag = c === 0 ? b.tags?.[r] : undefined;
              const dot = c === 0 ? b.dots?.[r] : undefined;
              return (
                <td key={c} data-label={b.headers[c]} className={cx(table.td, b.headers[c] !== "" && table.label)}>
                  {tag && (
                    <>
                      <span className={table.tag(tag)}>{tagLabel[tag]}</span>
                      <br />
                    </>
                  )}
                  {dot ? (
                    <span className={table.dot}>
                      <i aria-hidden="true" className={table.dotMark} style={{ width: dot[1], height: dot[1], background: dot[0] }} />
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
          <div className={sd.side}>
            <div className={sd.sticky}>
              <Head kicker={b.kicker} title={b.title} text={b.text} links={b.links} />
            </div>
            <div className="rv">
              <Table b={b} />
              {b.note && <p className={sd.note}>{b.note}</p>}
            </div>
          </div>
        );
      }
      return (
        <div className={sd.stack}>
          <Head kicker={b.kicker} title={b.title} text={b.text} links={b.links} />
          <div className="rv">
            <Table b={b} />
          </div>
          {b.note && <p className={cx(sd.note, "rv")}>{b.note}</p>}
        </div>
      );
    case "grid":
      return (
        <div className={sd.stack}>
          <Head kicker={b.kicker} title={b.title} />
          <div className={sd.grid(b.cols ?? 3)}>
            {b.items.map((t) => (
              <div key={t} className={cx(sd.cause, "rv")}>
                <p className={sd.causeP}>
                  <Linked text={t} links={b.links} />
                </p>
              </div>
            ))}
          </div>
          {b.note && (
            <p className={cx(sd.note, "rv")}>
              <Tbc text={b.note} />
            </p>
          )}
        </div>
      );
    case "panel":
      return (
        <div className={cx(sd.panel, "rv")}>
          <div className="flex flex-col gap-3.5">
            <span className="kick text-[#D9B98A]">
              {b.kicker}
            </span>
            <h2 className="h2"><Words text={b.title} /></h2>
            {b.intro && <p className={sd.panelP}>{b.intro}</p>}
          </div>
          <div>
            <Ticks items={b.items} tone="panel" />
            {b.note && (
              <p className={cx(sd.panelP, "pt-3.5")}>
                <Tbc text={b.note} />
              </p>
            )}
          </div>
        </div>
      );
    case "callout":
      return (
        <div className={cx(sd.callout, "rv")}>
          <div className="flex flex-col gap-3.5">
            <span className="kick">{b.kicker}</span>
            <h2 className="h2"><Words text={b.title} /></h2>
          </div>
          <div className="flex flex-col gap-3.5">
            {(Array.isArray(b.text) ? b.text : [b.text]).map((t) => (
              <p key={t} className={sd.calloutP}>
                <Linked text={t} links={b.links} />
              </p>
            ))}
          </div>
        </div>
      );
    case "timeline":
      return (
        <div className={sd.stack}>
          <Head kicker={b.kicker} title={b.title} />
          <div className="relative">
            {/* Two steps sit side by side without the joining line. */}
            {b.steps.length !== 2 && (
              <div className={sd.line} aria-hidden="true">
                <i className={cx("cv-grow", sd.lineFill)} />
              </div>
            )}
            <div className={sd.timeline(b.steps.length === 2)}>
              {b.steps.map((s, i) => (
                <div key={s.title} className={cx(sd.step, "rv")}>
                  <span className={sd.stepNum(i === 0)} aria-hidden="true">
                    <i className={sd.stepDot} />
                  </span>
                  <h3 className={sd.stepTitle}>{s.title}</h3>
                  {s.text && (
                    <p className={sd.stepP}>
                      <Tbc text={s.text} />
                    </p>
                  )}
                  {s.items && (
                    <Ticks items={s.items} tone="step" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "care":
      return (
        <div className={sd.care}>
          <div className={cx(sd.yes, "rv")}>
            <span className="kick">{b.kicker}</span>
            <h2 className="h2"><Words text={b.title} /></h2>
            <Ticks items={b.items} tone="care" />
          </div>
          <CostCard text={b.cost} title={b.costTitle} />
        </div>
      );
    case "cost":
      return (
        <div className={cx(sd.panel, "rv")}>
          <div className="flex flex-col gap-3.5">
            <span className="kick text-[#D9B98A]">
              Pricing
            </span>
            <h2 className="h2"><Words text={b.costTitle ?? "What Affects the Cost"} /></h2>
          </div>
          <p className={cx(sd.panelP, "text-[17px]")}>
            {b.text}
          </p>
        </div>
      );
  }
}

function CostCard({ text, title = "What Affects the Cost" }: { text: string; title?: string }) {
  return (
    <div className={cx(sd.no, "rv")}>
      <span className="kick text-[#D9B98A]">
        Pricing
      </span>
      <h2 className="h2"><Words text={title} /></h2>
      <p className={sd.noP}>{text}</p>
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
      <section id="about" className="sec pt-5 pb-[90px]">
        <div className="wrap">
          <div className={cx(sd.qa, "rv")}>
            <div className="flex flex-col gap-4">
              <span className="kick">Quick answer</span>
              <h2 className="h2 text-[44px] leading-[1.05]">
                <Words text={d.quick.title} />
              </h2>
              <p className={sd.qaP}>{d.quick.text}</p>
            </div>
            <div className={sd.qaBox}>
              <ul className={ticks.list("default")}>
                {d.quick.points.map((p) => (
                  <li key={p} className={ticks.item("default")}>
                    <span className={ticks.icon("default")}>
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
          <section key={i} className={cx("sec sd-sec", mist && sd.mist, b.type === "cost" ? "py-[90px]" : "py-[100px]")}>
            <div className="wrap">
              <Block b={b} />
            </div>
          </section>
        );
      })}

      {related.length > 0 && (
        <section className={sd.related.section}>
          <div className={cx("wrap", sd.related.wrap)}>
            <div className={cx("rv", sd.related.head)}>
              <span className="kick">Continue exploring</span>
              <h2 className="h2"><Words text="Related Treatments" /></h2>
            </div>
            <nav className={sd.related.grid} aria-label="Related treatments">
              {related.map((item) => (
                <Link key={item.title} href={item.href} data-track="related_service_click" className={sd.related.card}>
                  <span className={sd.related.media}>
                    <Photo src={item.image.src} alt={item.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px" />
                  </span>
                  <span className={sd.related.copy}>
                    <small className={sd.related.group}>{item.group}</small>
                    <strong className={sd.related.title}>{item.title}</strong>
                    <span className={sd.related.more}>Explore treatment <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
      )}

      <section id="faqs" className="sec pt-[90px] pb-[110px]">
        <div className="wrap flex flex-col gap-10">
          <div className="rv flex max-w-[860px] flex-col gap-4">
            <span className="kick">FAQs</span>
            <h2 className="h2 text-[54px] leading-[1.02]">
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
