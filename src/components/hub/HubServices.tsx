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

type Props = {
  hubPath: string;
  anchor: string;
  kicker: string;
  title: string;
  text: string;
  groups: string[];
  items: HubService[];
};

/** Filterable service grid; cards re-animate in on every filter change. */
export default function HubServices({ hubPath, anchor, kicker, title, text, groups, items }: Props) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...groups].map((label) => ({
    label,
    count: label === "All" ? items.length : items.filter((s) => s.group === label).length,
  }));
  const shown = items.filter((s) => filter === "All" || s.group === filter);

  return (
    <section id={anchor} className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">{kicker}</span>
            <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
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

        <div className="hb-grid3">
          {shown.map((s, i) => (
            <Link key={`${filter}-${s.title}`} href={serviceHref(hubPath, s.title, s.slug)} className="hb-svc" data-track="service_card_click" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="hb-svc-media img" style={{ background: tints[i % tints.length] }} role={s.image ? undefined : "img"} aria-label={s.image ? undefined : s.alt}>
                {s.image && <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />}
                <span className="hb-stag">{s.group}</span>
              </div>
              <div className="hb-svc-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.tbc && (
                  <span style={{ alignSelf: "flex-start", fontSize: 13 }}>
                    <Tbc text={s.tbc} />
                  </span>
                )}
                <span className="hb-slink">
                  {s.cta} <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
