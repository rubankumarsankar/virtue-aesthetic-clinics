import Photo from "@/components/ui/Photo";
import type { Img } from "@/data/hubs/types";
import { Tbc } from "./Tbc";
import Words from "@/components/ui/Words";
import { cx, hb } from "./hb";

const a = hb.assess;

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
      <div className={cx("wrap", a.grid)}>
        <div className={cx("rv", a.visual)}>
          <div className={a.media} style={{ background: tint }} role={image ? undefined : "img"} aria-label={image ? undefined : imageAlt}>
            {image && <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 480px" />}
          </div>
          <div className={a.badge}>
            <div className={a.lens} aria-hidden="true" />
            <span className={a.badgeText}>{badge}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="kick">{kicker}</span>
            <h2 className="h2" style={{ fontSize: 50, lineHeight: 1.02, fontWeight: 600 }}>
              <Words text={title} />
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {rows.map((r) => (
              <div key={r.title} className={cx("rv", a.row)}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <h3 className={a.rowTitle}>{r.title}</h3>
                  <p className={a.rowText}>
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
