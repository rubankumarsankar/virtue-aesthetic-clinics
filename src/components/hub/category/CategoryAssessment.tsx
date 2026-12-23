import Photo from "@/components/ui/Photo";
import type { Img } from "@/data/hubs/types";
import { Tbc } from "../Tbc";
import { cx, h2, head, section } from "./ui";
import Words from "@/components/ui/Words";

type Props = {
  kicker: string;
  title: string;
  image?: Img;
  imageAlt: string;
  tint: string;
  badge: string;
  rows: readonly { title: string; text: string }[];
};

/** Assessment: a sticky captioned photo beside a ruled list of what the doctor looks at. */
export default function CategoryAssessment({ kicker, title, image, imageAlt, tint, badge, rows }: Props) {
  return (
    <section id="assessment" className={cx(section, "py-[130px]")}>
      <div className="wrap grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-start gap-[clamp(48px,7vw,112px)] max-[960px]:grid-cols-[minmax(0,1fr)]">
        <figure className="rv sticky top-[180px] m-0 flex flex-col gap-5 max-[960px]:static">
          <div
            className="img still aspect-[4/5] rounded-[28px] max-[960px]:aspect-[4/3]"
            style={{ background: tint }}
            role={image ? undefined : "img"}
            aria-label={image ? undefined : imageAlt}
          >
            {image && <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 460px" />}
          </div>
          <figcaption className="flex items-center gap-3.5 font-display text-[22px] leading-[1.3] italic text-teal before:h-[1.5px] before:w-9 before:flex-none before:bg-gold before:content-['']">
            {badge}
          </figcaption>
        </figure>
        <div>
          <div className={cx(head, "rv")}>
            <span className="kick">{kicker}</span>
            <h2 className={h2}><Words text={title} /></h2>
          </div>
          <dl className="m-0 mt-12">
            {rows.map((r) => (
              <div
                key={r.title}
                className={cx(
                  "rv relative grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-8 border-t border-line py-[30px] last:border-b",
                  "before:absolute before:-top-px before:left-0 before:h-[1.5px] before:w-full before:origin-left before:scale-x-0 before:bg-ink before:transition-transform before:duration-[700ms] before:ease-out-soft before:content-[''] hover:before:scale-x-100",
                  "max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-2.5 max-[960px]:py-6",
                )}
              >
                <dt className="font-display text-[24px] leading-[1.2] font-normal tracking-[-.01em]">{r.title}</dt>
                <dd className="m-0 text-[16px] leading-[1.7] text-muted">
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
