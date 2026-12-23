import Link from "next/link";
import RotatingBadge from "@/components/booking/RotatingBadge";
import Photo from "@/components/ui/Photo";
import { ArrowUpRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";
import { cx, hx } from "@/components/hub/hb";
import { contouringArrow, contouringBar, tile, type TileTone } from "@/components/ui/canvas";

const tones: TileTone[] = ["teal", "sand", "ink", "mist"];

/** Hero bento: clinic photo, one tile per category, then the Body & Face Contouring bar. */
export default function TreatmentsBento({ image }: { image: { src: string; alt: string } }) {
  return (
    <div className={hx.bento}>
      <div className={cx("img", hx.bentoPhoto)} style={{ background: "linear-gradient(160deg,#B9D3CD,#6FA39B)" }}>
        <Photo src={image.src} alt={image.alt} sizes="(max-width: 960px) 100vw, 520px" eager />
      </div>
      <div className={hx.bentoTiles}>
        {hubCategories.map((c, i) => (
          <Link key={c.hub.path} href={c.hub.path} className={tile.root(tones[i % tones.length])} data-track="category_tile_click" data-track-label={c.hub.name}>
            <div className={tile.body(false)}>
              <span className={tile.foot}>
                {c.hub.name.replace(/ Treatments$/, "")}{" "}
                <span className={tile.arrow(tones[i % tones.length])} aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <a className={contouringBar} href="#cat-body">
        <span>
          <b>{bodyContouringCard.title}</b> · {bodyContouringCard.includes.join(" · ")}
        </span>
        <span className={contouringArrow} aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </a>
      {/* top-left corner: the seam between photo and tiles covered the concern pills and the tile counts */}
      <RotatingBadge id="ring-treatments" trackLocation="hub_badge" style={{ left: -24, top: -44 }} />
    </div>
  );
}
