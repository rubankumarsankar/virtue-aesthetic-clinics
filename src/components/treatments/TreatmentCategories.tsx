import Link from "next/link";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ArrowDown, ArrowRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";

type ServiceCard = { title: string; group: string; text?: string };

/** First sentence of a service description, used as the card summary. */
const firstSentence = (text: string) => text.match(/^[\s\S]*?[.?!](?=\s|$)/)?.[0] ?? text;

const sectionId = (path: string) => `cat-${path.split("/").filter(Boolean).pop()}`;

/** One service card — a link once that page is built (hrefs only lists built pages), plain text until then. */
function ServiceTile({ s, href }: { s: ServiceCard; href?: string }) {
  const body = (
    <>
      <span className="tc-sg">{s.group}</span>
      <h4>{s.title}</h4>
      {s.text && <p>{s.text}</p>}
      {href && (
        <span className="tc-sa" aria-hidden="true">
          <ArrowRight size={16} />
        </span>
      )}
    </>
  );
  return href ? (
    <Link className="tc-svc rv" href={href} data-track="category_service_click" data-track-label={s.title}>
      {body}
    </Link>
  ) : (
    <div className="tc-svc off rv">{body}</div>
  );
}

/**
 * Sticky category nav, then one section per category listing every service it covers, then Body & Face
 * Contouring (a label grouping three standalone pages — not a fifth category).
 */
export default function TreatmentCategories({ hrefs }: { hrefs: Record<string, string> }) {
  const bodyId = "cat-body";
  const sections = hubCategories.map((c) => ({
    id: sectionId(c.hub.path),
    short: c.hub.name.replace(/ (Treatments|& Aesthetics)$/, ""),
    category: c,
    services: c.hub.services.items.map((s) => ({ title: s.title, group: s.group, text: firstSentence(s.text) })),
  }));
  const bodyServices: ServiceCard[] = bodyContouringCard.includes.map((title) => ({ title, group: bodyContouringCard.title, text: bodyContouringCard.summaries[title] }));

  return (
    <div id="categories">
      <nav className="tc-nav" aria-label="Treatment categories">
        <div className="wrap tc-nav-row">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`}>
              <span className="tc-n">0{i + 1}</span>
              {s.short}
            </a>
          ))}
          <a href={`#${bodyId}`}>
            <span className="tc-n">0{sections.length + 1}</span>
            Body &amp; Face
          </a>
          <a className="tc-alt" href="#browse-by-concern">
            Browse by concern <ArrowDown size={15} />
          </a>
        </div>
      </nav>

      <div className="wrap" style={{ paddingTop: 72 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="kick">4 categories · body &amp; face contouring</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            Treatment Offered
          </h2>
        </div>
      </div>

      {sections.map(({ id, category: c, services }, i) => (
        <section key={id} id={id} className={`tc-cat${i % 2 ? " mint" : ""}`}>
          <div className="wrap tc-cat-grid">
            <div className="tc-cat-intro rv">
              <span className="tc-big" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="hb-count">{c.serviceCount} services</span>
              <h3>
                <Link href={c.hub.path} data-track="category_card_click" data-track-label={c.hub.name}>
                  {c.hub.name}
                </Link>
              </h3>
              <p>{c.text}</p>
              <div className="tc-cat-media img" style={{ background: c.tint }}>
                <Photo src={c.image.src} alt={c.image.alt} sizes="(max-width: 960px) 100vw, 440px" />
              </div>
              <div>
                <Button href={c.hub.path}>{c.cta}</Button>
              </div>
            </div>
            <div className="tc-svcs">
              {services.map((s) => (
                <ServiceTile key={s.title} s={s} href={hrefs[s.title]} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id={bodyId} className="tc-cat dark">
        <div className="wrap tc-cat-grid">
          <div className="tc-cat-intro rv">
            <span className="tc-big" aria-hidden="true">
              0{sections.length + 1}
            </span>
            <span className="hb-count">Standalone services</span>
            <h3>
              <Link href={bodyContouringCard.href} data-track="category_card_click" data-track-label={bodyContouringCard.title}>
                {bodyContouringCard.title}
              </Link>
            </h3>
            <p>{bodyContouringCard.text}</p>
            <div className="tc-cat-media img" style={{ background: "linear-gradient(160deg,#F1E4D4,#D2A98F)" }}>
              <Photo src={bodyContouringCard.image.src} alt={bodyContouringCard.image.alt} sizes="(max-width: 960px) 100vw, 440px" objectPosition="72% center" />
            </div>
            <div>
              <Button href={bodyContouringCard.href} variant="b3">
                {bodyContouringCard.cta}
              </Button>
            </div>
          </div>
          <div className="tc-svcs">
            {bodyServices.map((s) => (
              <ServiceTile key={s.title} s={s} href={hrefs[s.title]} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
