import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";

/** "Includes" link — plain text until that service page is built (hrefs only lists built pages). */
function IncludeLink({ name, href }: { name: string; href?: string }) {
  return href ? (
    <Link href={href} data-track="category_include_click" data-track-label={name}>
      {name}
    </Link>
  ) : (
    <span className="hb-inc-off">{name}</span>
  );
}

/**
 * Four equal category cards, then Body & Face Contouring as a smaller full-width card (a label grouping three
 * standalone pages — not a fifth category). The whole card links to its main page; "Includes" links go to services.
 */
export default function TreatmentCategories({ hrefs }: { hrefs: Record<string, string> }) {
  return (
    <section id="categories" className="sec" style={{ paddingBlock: "60px 110px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="kick">4 categories · body &amp; face contouring</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            Treatment Offered
          </h2>
        </div>

        <div className="hb-grid2 tc-grid" style={{ gap: 24 }}>
          {hubCategories.map((c, i) => (
            <article key={c.hub.path} className="hb-cat rv">
              <div className="hb-cat-media img" style={{ background: c.tint }}>
                <Photo src={c.image.src} alt={c.image.alt} sizes="(max-width: 640px) 100vw, 600px" />
                <span className="hb-cnum" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <div className="hb-cat-body">
                <span className="hb-count">{c.serviceCount} services</span>
                <h3>
                  <Link className="hb-stretch" href={c.hub.path} data-track="category_card_click" data-track-label={c.hub.name}>
                    {c.hub.name}
                  </Link>
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "#4A5F5C" }}>{c.text}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 }}>
                  <span className="hb-inc-k">Includes</span>
                  <div className="hb-inc">
                    {c.includes.map((s) => (
                      <IncludeLink key={s} name={s} href={hrefs[s]} />
                    ))}
                  </div>
                </div>
                <span className="hb-ccta" aria-hidden="true">
                  {c.cta}{" "}
                  <span className="hb-ca">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <article className="hb-cat dark tc-body rv">
          <div className="hb-cat-media img" style={{ background: "linear-gradient(160deg,#F1E4D4,#D2A98F)" }}>
            <Photo src={bodyContouringCard.image.src} alt={bodyContouringCard.image.alt} sizes="(max-width: 960px) 100vw, 360px" objectPosition="72% center" />
          </div>
          <div className="hb-cat-body">
            <span className="hb-count">Standalone services</span>
            <h3>
              <Link className="hb-stretch" href={bodyContouringCard.href} data-track="category_card_click" data-track-label={bodyContouringCard.title}>
                {bodyContouringCard.title}
              </Link>
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.65 }}>{bodyContouringCard.text}</p>
            <div className="tc-body-foot">
              <div className="hb-inc">
                {bodyContouringCard.includes.map((s) => (
                  <IncludeLink key={s} name={s} href={hrefs[s]} />
                ))}
              </div>
              <span className="hb-ccta" aria-hidden="true">
                {bodyContouringCard.cta}{" "}
                <span className="hb-ca">
                  <ArrowRight size={16} />
                </span>
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
