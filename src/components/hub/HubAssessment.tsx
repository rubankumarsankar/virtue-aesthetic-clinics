import Photo from "@/components/ui/Photo";
import type { Img } from "@/data/hubs/types";
import { Tbc } from "./Tbc";

type Props = {
  kicker: string;
  title: string;
  image?: Img;
  imageAlt: string;
  tint: string;
  badge: string;
  rows: { title: string; text: string }[];
};

/** Photo with a circular "lens" badge, beside numbered assessment rows. */
export default function HubAssessment({ kicker, title, image, imageAlt, tint, badge, rows }: Props) {
  return (
    <section className="sec" style={{ paddingBlock: 110 }}>
      <div className="wrap hb-assess">
        <div className="hb-assess-visual rv">
          <div className="hb-assess-media img" style={{ background: tint }} role={image ? undefined : "img"} aria-label={image ? undefined : imageAlt}>
            {image && <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 480px" />}
          </div>
          <div className="hb-lensbadge">
            <div className="hb-lens" aria-hidden="true" />
            <span>{badge}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="kick">{kicker}</span>
            <h2 className="h2" style={{ fontSize: 50, lineHeight: 1.02, fontWeight: 600 }}>
              {title}
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rows.map((r, i) => (
              <div key={r.title} className="hb-arow rv">
                <span className="hb-an">{String(i + 1).padStart(2, "0")}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <h3>{r.title}</h3>
                  <p>
                    <Tbc text={r.text} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
