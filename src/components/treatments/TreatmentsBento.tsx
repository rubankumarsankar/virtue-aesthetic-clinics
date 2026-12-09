import Link from "next/link";
import RotatingBadge from "@/components/booking/RotatingBadge";
import Photo from "@/components/ui/Photo";
import { ArrowUpRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories, totalServices } from "@/data/treatments-hub";

const tones = ["t-teal", "t-sand", "t-ink", "t-mist"];

/** Hero bento: clinic photo with the treatment count, one tile per category, then the Body & Face Contouring bar. */
export default function TreatmentsBento({ image }: { image: { src: string; alt: string } }) {
  return (
    <div className="hx-hb">
      <div className="hx-hb-photo img" style={{ background: "linear-gradient(160deg,#B9D3CD,#6FA39B)" }}>
        <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 520px" eager />
        <div className="hx-hb-cnt">
          <b>{totalServices}</b>
          <span>
            treatments in
            <br />
            {hubCategories.length} categories
          </span>
        </div>
      </div>
      <div className="hx-hb-mini">
        {hubCategories.map((c, i) => (
          <Link key={c.hub.path} href={c.hub.path} className={`cv-tile ${tones[i % tones.length]}`} data-track="category_tile_click" data-track-label={c.hub.name}>
            <div className="tin">
              <span className="num">
                {c.serviceCount}
                <small>services</small>
              </span>
              <span className="tf">
                {c.hub.name.replace(/ Treatments$/, "")}{" "}
                <span className="ta" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <a className="cv-bfc" href="#cat-body">
        <span>
          <b>{bodyContouringCard.title}</b> · {bodyContouringCard.includes.join(" · ")}
        </span>
        <span className="ta" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </a>
      {/* top-left corner: the seam between photo and tiles covered the concern pills and the tile counts */}
      <RotatingBadge id="ring-treatments" trackLocation="hub_badge" style={{ left: -24, top: -44 }} />
    </div>
  );
}
