import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { Tbc } from "@/components/hub/Tbc";
import { hrefForService } from "@/data/hubs";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";

/** Category cards: the whole card links to the hub; "Includes" chips link straight to services. */
export default function TreatmentCategories() {
  return (
    <section id="categories" className="sec" style={{ paddingBlock: "60px 110px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="kick">4 categories + 1 standalone service</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            Treatment Categories
          </h2>
        </div>

        <div className="hb-grid2" style={{ gap: 24 }}>
          {hubCategories.map((c, i) => (
            <article key={c.hub.path} className="hb-cat rv">
              <div className="hb-cat-media img" style={{ background: c.tint }}>
                <Photo src={c.image.src} alt={c.image.alt} sizes="(max-width: 640px) 100vw, 600px" />
                <span className="hb-cnum" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <div className="hb-cat-body">
                <span className="hb-count">{c.hub.services.items.length} services</span>
                <h3>
                  <Link className="hb-stretch" href={c.hub.path} data-track="category_card_click">
                    {c.hub.name}
                  </Link>
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "#4A5F5C" }}>{c.text}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 }}>
                  <span className="hb-inc-k">Includes</span>
                  <div className="hb-inc">
                    {c.includes.map((s) => (
                      <Link key={s} href={hrefForService(s)} data-track="category_include_click">
                        {s}
                      </Link>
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

          <article className="hb-cat dark rv">
            <div className="hb-cat-media img" style={{ background: "linear-gradient(160deg,#F1E4D4,#D2A98F)" }}>
              <Photo src={bodyContouringCard.image.src} alt={bodyContouringCard.image.alt} sizes="(max-width: 960px) 100vw, 420px" objectPosition="72% center" />
            </div>
            <div className="hb-cat-body">
              <span className="hb-count">Standalone service</span>
              <h3 style={{ fontSize: 32 }}>
                <Link className="hb-stretch" href={bodyContouringCard.href} data-track="category_card_click">
                  {bodyContouringCard.title}
                </Link>
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.65 }}>
                <Tbc text={bodyContouringCard.text} />
              </p>
              <span className="hb-ccta" aria-hidden="true">
                {bodyContouringCard.cta}{" "}
                <span className="hb-ca">
                  <ArrowRight size={16} />
                </span>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
