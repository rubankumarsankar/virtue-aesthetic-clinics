import Link from "next/link";
import { bodyFaceContouring, categories } from "@/data/home";
import { ArrowUpRight } from "@/components/ui/Icons";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";
import { cx, tile } from "@/components/ui/canvas";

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

        <div className="cv-gal photo grid grid-cols-12 gap-4 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:[&>*]:col-span-full! max-[960px]:[&>*]:row-auto!">
          {categories.map((c, i) => (
            <Link key={c.title} href={c.link} className={cx("rv", tile.root("dark"), i < 3 ? "col-span-4" : "col-span-6")} style={{ background: c.bg }}>
              <div className={tile.media}>
                <Photo src={c.image.src} alt={c.image.alt} sizes={i < 3 ? "(max-width: 960px) 100vw, 410px" : "(max-width: 960px) 100vw, 610px"} />
              </div>
              <div className={tile.body(true)}>
                <h3 className={tile.title}>{c.title}</h3>
                <div className={tile.textBlock}>
                  <p className={tile.text}>{c.text}</p>
                </div>
                <span className={tile.foot}>
                  {c.cta}{" "}
                  <span className={tile.arrow("dark")}>
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", fontSize: 15, color: "#4A5F5C" }}>
          {bodyFaceContouring.label} also includes:{" "}
          {bodyFaceContouring.links.slice(1).map((l, i) => (
            <span key={l.label} style={{ display: "inline-flex", gap: 14 }}>
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link href={l.link} style={{ fontWeight: 600, display: "inline-flex", alignItems: "center", minHeight: 44 }}>
                {l.label === "Lipolysis" ? "Lipolysis Treatment" : l.label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
