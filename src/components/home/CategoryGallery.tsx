import Link from "next/link";
import { categories } from "@/data/home";
import { ArrowUpRight } from "@/components/ui/Icons";
import Words from "@/components/ui/Words";

/**
 * Category tiles. A mouse-only cover link (.gc-cover) keeps the whole tile clickable, while keyboard and screen-reader
 * users get the heading link — so the Body & Face Contouring tile can carry its own text links (links can't be nested).
 */
export default function CategoryGallery() {
  return (
    <section id="treatments" className="sec" style={{ paddingBlock: "40px 120px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">Treatment categories</span>
            <h2 className="h2" style={{ fontSize: 60, lineHeight: 1, fontWeight: 600 }}>
              <Words text="Explore Our Skin, Hair & Aesthetic Treatments" />
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Virtue Aesthetic Clinic offers treatment options across different skin, hair, laser and aesthetic concerns. Explore the
            categories below to understand the services available and find the information relevant to your needs.
          </p>
        </div>

        <div className="gal rv">
          {categories.map((c) => (
            <div key={c.title} className="gc" style={{ background: c.bg }}>
              <Link className="gc-cover" href={c.link} tabIndex={-1} aria-hidden="true" />
              <span className="gn">0{c.n}</span>
              <span className="gt" aria-hidden="true">
                {c.title}
              </span>
              <div className="gx" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <h3 style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.05 }}>
                  <Link className="gc-main" href={c.link} aria-describedby={`cat-cta-${c.n}`}>
                    {c.title}
                  </Link>
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, opacity: 0.9 }}>{c.text}</p>
                <span id={`cat-cta-${c.n}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600, paddingTop: 4 }}>
                  {c.cta} <ArrowUpRight size={18} />
                </span>
                {c.subLinks && (
                  <ul className="gsub" aria-label={`More in ${c.title}`}>
                    {c.subLinks.map((s) => (
                      <li key={s.link}>
                        <Link href={s.link}>
                          {s.label} <ArrowUpRight size={14} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
