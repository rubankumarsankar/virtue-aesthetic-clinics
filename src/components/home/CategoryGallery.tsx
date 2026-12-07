import Link from "next/link";
import { bodyFaceContouring, categories } from "@/data/home";
import { ArrowUpRight } from "@/components/ui/Icons";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";

/** Bento position of each category tile (12-column grid; Skin is the large tile). */
const placement = [
  { gridColumn: "span 7", gridRow: "span 2" },
  { gridColumn: "span 5" },
  { gridColumn: "span 5" },
  { gridColumn: "span 6" },
  { gridColumn: "span 6" },
];

/** Category bento: one linked tile per category, with Body & Face Contouring's other pages listed underneath. */
export default function CategoryGallery() {
  return (
    <section id="treatments" className="sec" style={{ paddingBlock: "40px 120px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">Treatment categories</span>
            <h2 className="h2" style={{ fontSize: 60, lineHeight: 1.02 }}>
              <Words text="Explore Our Skin, Hair &" />{" "}
              <em>
                <Words text="Aesthetic" start={5} />
              </em>{" "}
              <Words text="Treatments" start={6} />
            </h2>
          </div>
          {/* <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Virtue Aesthetic Clinic offers treatment options across different skin, hair, laser and aesthetic concerns. Explore the
            categories below to understand the services available and find the information relevant to your needs.
          </p> */}
        </div>

        <div className="cv-gal photo">
          {categories.map((c, i) => (
            <Link key={c.title} href={c.link} className="cv-tile t-dark rv" style={{ ...placement[i], background: c.bg, "--tile": c.bg }}>
              <div className="media img still">
                <Photo src={c.image.src} alt={c.image.alt} sizes={i === 0 ? "(max-width: 960px) 100vw, 760px" : "(max-width: 960px) 100vw, 640px"} objectPosition={i === 0 ? "35% 20%" : "center 30%"} />
              </div>
              <div className="tin">
                <span className="tg">0{c.n} · Category</span>
                <h3 className="tt">{c.title}</h3>
                <div className="tb">
                  <p className="tx">{c.text}</p>
                </div>
                <span className="tf">
                  {c.cta}{" "}
                  <span className="ta">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </div>
              <span className="gn" aria-hidden="true">
                0{c.n}
              </span>
            </Link>
          ))}
        </div>

        <p className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", fontSize: 15, color: "#4A5F5C" }}>
          {bodyFaceContouring.label} also includes:{" "}
          {bodyFaceContouring.links.slice(1).map((l, i) => (
            <span key={l.link} style={{ display: "inline-flex", gap: 14 }}>
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link href={l.link} style={{ fontWeight: 600 }}>
                {l.label === "Lipolysis" ? "Lipolysis Treatment" : l.label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
