import { pillars } from "@/data/home";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";
import { cx, how } from "@/components/ui/canvas";

export default function Pillars() {
  return (
    <section id="about" className="sec hx-band" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 72 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">How we work</span>
            <h2 className="h2" style={{ fontSize: 60, lineHeight: 1 }}>
              <Words text="Care That Begins with" />{" "}
              <em>
                <Words text="Understanding" start={4} />
              </em>
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Choosing a clinic for your skin, hair or aesthetic concerns is an important decision. At Virtue Aesthetic Clinic, the focus is
            on understanding your concerns, discussing suitable options and helping you make informed decisions about your care.
          </p>
        </div>
        <div className={how.grid}>
          <div className={how.line} aria-hidden="true">
            <i className={how.lineFill} />
          </div>
          {pillars.map((p) => (
            <div key={p.n} className={cx("rv", how.card)}>
              <div className="img still hc-pic relative mb-1.5 aspect-[212/120] max-h-[150px] w-full overflow-hidden rounded-[18px]">
                <Photo src={p.image.src} alt={p.image.alt} sizes="(max-width: 960px) 100vw, 260px" />
              </div>
              <h3 className={how.title}>{p.title}</h3>
              <p className={how.text}>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
