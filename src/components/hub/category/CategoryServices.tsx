"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { serviceHref, type HubService } from "@/data/hubs/types";

const tints = [
  "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  "linear-gradient(160deg,#F1E4D4,#C9A083)",
  "linear-gradient(160deg,#DCE9E6,#8DB8B0)",
  "linear-gradient(160deg,#D5E6E2,#316863)",
];

type Props = {
  hubPath: string;
  anchor: string;
  title: string;
  text: string;
  groups: string[];
  items: HubService[];
};

/** Services: a sliding segmented filter above a calm, uniform grid of service cards. */
export default function CategoryServices({ hubPath, anchor, title, text, groups, items }: Props) {
  const [filter, setFilter] = useState("All");
  const segRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const shown = items.filter((s) => filter === "All" || s.group === filter);

  // Slide the highlight under the selected filter; re-measure when the control resizes.
  useLayoutEffect(() => {
    const seg = segRef.current;
    const thumb = thumbRef.current;
    if (!seg || !thumb) return;
    const place = () => {
      const btn = seg.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
      if (!btn) return;
      thumb.style.width = `${btn.offsetWidth}px`;
      thumb.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(seg);
    return () => ro.disconnect();
  }, [filter]);

  return (
    <section id={anchor} className="ct-sec ct-services">
      <div className="wrap">
        <div className="ct-split-head rv">
          <div className="ct-head">
            <span className="kick">What we offer</span>
            <h2 className="h2 ct-h2">{title}</h2>
          </div>
          <p className="ct-sub">{text}</p>
        </div>

        {groups.length > 1 && (
          <div className="ct-seg-wrap rv">
            <div className="ct-seg" role="group" aria-label="Filter services by group" ref={segRef}>
              <span className="ct-seg-thumb" ref={thumbRef} aria-hidden="true" />
              {["All", ...groups].map((g) => (
                <button key={g} type="button" aria-pressed={filter === g} onClick={() => setFilter(g)}>
                  {g === "All" ? "All services" : g}
                </button>
              ))}
            </div>
          </div>
        )}

        <ul className="ct-grid">
          {shown.map((s, i) => (
            <li key={`${filter}-${s.title}`} className="ct-card" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
              <Link href={serviceHref(hubPath, s.title, s.slug)} data-track="service_card_click" data-track-label={s.title}>
                <div className="ct-card-media img still" style={{ background: tints[i % tints.length] }} role={s.image ? undefined : "img"} aria-label={s.image ? undefined : s.alt}>
                  {s.image ? (
                    <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" objectPosition="center 28%" />
                  ) : (
                    <span className="ct-card-mono" aria-hidden="true">
                      {s.group}
                    </span>
                  )}
                </div>
                <span className="ct-card-group">{s.group}</span>
                <h3 className="ct-card-title">{s.title}</h3>
                <p className="ct-card-text">{s.text}</p>
                <span className="ct-card-cta">
                  Learn more <ArrowRight size={15} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
