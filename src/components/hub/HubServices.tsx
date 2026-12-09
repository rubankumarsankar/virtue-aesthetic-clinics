"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { serviceHref, type HubService } from "@/data/hubs/types";
import { Tbc } from "./Tbc";

const tints = [
  "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  "linear-gradient(160deg,#F1E4D4,#D2A98F)",
  "linear-gradient(160deg,#E6EFED,#8DB8B0)",
  "linear-gradient(160deg,#D5E6E2,#316863)",
];

/** Tile colours, cycled. */
const tones = ["t-ink", "t-line", "t-sand", "t-line", "t-teal", "t-line", "t-line", "t-sand", "t-ink", "t-line", "t-teal", "t-line"];

/** Bento rows on a 6-column grid; a short last row shares the width evenly. */
const ROWS = [[4, 2], [2, 2, 2], [3, 3], [2, 4], [2, 2, 2]];
function spans(n: number): number[] {
  const out: number[] = [];
  for (let r = 0; out.length < n; r += 1) {
    const row = ROWS[r % ROWS.length];
    const left = n - out.length;
    out.push(...(left < row.length ? Array.from({ length: left }, () => 6 / left) : row));
  }
  return out;
}

type Props = {
  hubPath: string;
  anchor: string;
  kicker: string;
  title: string;
  text: string;
  groups: string[];
  items: HubService[];
};

/** "What this covers": filterable bento of the hub's services; tiles re-animate in on every filter change. */
export default function HubServices({ hubPath, anchor, kicker, title, text, groups, items }: Props) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...groups].map((label) => ({
    label,
    count: label === "All" ? items.length : items.filter((s) => s.group === label).length,
  }));
  const shown = items.filter((s) => filter === "All" || s.group === filter);
  const sp = spans(shown.length);

  return (
    <section id={anchor} className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">What this covers · {kicker}</span>
            <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02 }}>
              {title}
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>{text}</p>
        </div>

        <div role="group" aria-label="Filter services by group" className="hb-filters rv">
          {filters.map((f) => (
            <button key={f.label} type="button" className={`hb-fpill${filter === f.label ? " on" : ""}`} aria-pressed={filter === f.label} onClick={() => setFilter(f.label)}>
              {f.label} <span className="hb-fc">{f.count}</span>
            </button>
          ))}
        </div>

        <div className="cv-bento">
          {shown.map((s, i) => (
            <Link
              key={`${filter}-${s.title}`}
              href={serviceHref(hubPath, s.title, s.slug)}
              className={`cv-tile cv-pop ${tones[i % tones.length]}`}
              data-track="service_card_click"
              style={{ gridColumn: `span ${sp[i]}`, animationDelay: `${i * 0.05}s` }}
            >
              {s.image && (
                <div className="media img" style={{ background: tints[i % tints.length] }}>
                  <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 960px) 100vw, 800px" objectPosition="center 28%" />
                </div>
              )}
              <div className="tin">
                <span className="tg">{s.group}</span>
                <h3 className="tt">{s.title}</h3>
                <div className="tb">
                  <p className="tx">{s.text}</p>
                  {s.tbc && (
                    <span style={{ fontSize: 12.5 }}>
                      <Tbc text={s.tbc} />
                    </span>
                  )}
                </div>
                <span className="tf">
                  {s.cta}{" "}
                  <span className="ta" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
