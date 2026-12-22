import Photo from "@/components/ui/Photo";
import type { Img } from "@/data/hubs/types";
import { Tbc } from "../Tbc";

type Props = {
  kicker: string;
  title: string;
  image?: Img;
  imageAlt: string;
  tint: string;
  badge: string;
  rows: { title: string; text: string }[];
};

/** Assessment: a sticky captioned photo beside a ruled list of what the doctor looks at. */
export default function CategoryAssessment({ kicker, title, image, imageAlt, tint, badge, rows }: Props) {
  return (
    <section id="assessment" className="ct-sec ct-assess">
      <div className="wrap ct-assess-grid">
        <figure className="ct-assess-fig rv">
          <div className="ct-assess-media img still" style={{ background: tint }} role={image ? undefined : "img"} aria-label={image ? undefined : imageAlt}>
            {image && <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 460px" />}
          </div>
          <figcaption>{badge}</figcaption>
        </figure>
        <div>
          <div className="ct-head rv">
            <span className="kick">{kicker}</span>
            <h2 className="h2 ct-h2">{title}</h2>
          </div>
          <dl className="ct-rows">
            {rows.map((r) => (
              <div key={r.title} className="ct-row rv">
                <dt>{r.title}</dt>
                <dd>
                  <Tbc text={r.text} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
