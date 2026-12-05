import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";

const tones = ["t-teal", "t-sand", "t-ink", "t-mist"];

/** Quick category tiles under the hero: service count per category, then the Body & Face Contouring bar. */
export default function TreatmentsBento() {
  return (
    <section className="sec" style={{ paddingBlock: "8px 0" }}>
      <div className="wrap cv-hb">
        {hubCategories.map((c, i) => (
          <Link key={c.hub.path} href={c.hub.path} className={`cv-tile rv ${tones[i % tones.length]}`} data-track="category_tile_click" data-track-label={c.hub.name}>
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
        <a className="cv-bfc rv" href="#cat-body">
          <span>
            <b>{bodyContouringCard.title}</b> · {bodyContouringCard.includes.join(" · ")}
          </span>
          <span className="ta" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </a>
      </div>
    </section>
  );
}
