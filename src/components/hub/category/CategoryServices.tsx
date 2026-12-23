"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import { serviceHref, type HubService } from "@/data/hubs/types";
import { cx, focusRing, h2, head, section, splitHead, sub } from "./ui";
import Words from "@/components/ui/Words";

const tints = [
  "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  "linear-gradient(160deg,#F1E4D4,#C9A083)",
  "linear-gradient(160deg,#DCE9E6,#8DB8B0)",
  "linear-gradient(160deg,#D5E6E2,#316863)",
] as const;

type Props = {
  hubPath: string;
  anchor: string;
  title: string;
  text: string;
  groups: readonly string[];
  items: readonly HubService[];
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
    <section id={anchor} className={cx(section, "border-y border-[#E7EFED] bg-[#F6F9F8] pt-[110px] pb-[120px]")}>
      <div className="wrap">
        <div className={cx(splitHead, "rv")}>
          <div className={head}>
            <span className="kick">What we offer</span>
            <h2 className={h2}><Words text={title} /></h2>
          </div>
          <p className={cx(sub, "text-muted")}>{text}</p>
        </div>

        {groups.length > 1 && (
          <div className="rv -mx-1 mt-11 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              ref={segRef}
              role="group"
              aria-label="Filter services by group"
              className="relative inline-flex gap-0.5 rounded-full bg-white p-[5px] shadow-[inset_0_0_0_1px_var(--mint-2)]"
            >
              <span
                ref={thumbRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-[5px] bottom-[5px] left-0 rounded-full bg-ink transition-[transform,width] duration-500 ease-out-soft"
              />
              {["All", ...groups].map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={filter === g}
                  onClick={() => setFilter(g)}
                  className={cx(
                    "relative z-1 min-h-[42px] flex-none cursor-pointer rounded-full border-0 bg-transparent px-5 font-body text-[14px] font-semibold whitespace-nowrap transition-colors duration-[350ms]",
                    filter === g ? "text-white" : "text-muted hover:text-ink",
                    focusRing,
                  )}
                >
                  {g === "All" ? "All services" : g}
                </button>
              ))}
            </div>
          </div>
        )}

        <ul className="m-0 mt-12 grid list-none grid-cols-3 gap-x-7 gap-y-14 p-0 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-11">
          {shown.map((s, i) => (
            <li key={`${filter}-${s.title}`} className="animate-ct-in" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
              <Link
                href={serviceHref(hubPath, s.title, s.slug)}
                data-track="service_card_click"
                data-track-label={s.title}
                className="group flex h-full flex-col gap-3 text-ink no-underline focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-teal"
              >
                <div
                  className="img still relative isolate mb-2.5 aspect-[4/3] rounded-[22px] [&_img]:transition-transform [&_img]:duration-[1100ms] [&_img]:ease-out-soft group-hover:[&_img]:scale-105"
                  style={{ background: tints[i % tints.length] }}
                  role={s.image ? undefined : "img"}
                  aria-label={s.image ? undefined : s.alt}
                >
                  {s.image ? (
                    <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" objectPosition="center 28%" />
                  ) : (
                    <>
                      {/* no photo: fine concentric line art and a soft gold glow instead of an empty tint */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 z-0 bg-[repeating-radial-gradient(circle_at_88%_112%,transparent_0_22px,rgba(255,255,255,.32)_22px_23px),radial-gradient(circle_at_88%_100%,rgba(255,255,255,.35),transparent_55%)]"
                      />
                      <span aria-hidden="true" className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_12%_0%,rgba(217,185,138,.35),transparent_50%)]" />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-[22px] bottom-[18px] z-1 font-display text-[28px] leading-[1.1] italic tracking-[-.01em] text-white/92 transition-transform duration-[800ms] ease-out-soft group-hover:-translate-y-1"
                      >
                        {s.group}
                      </span>
                    </>
                  )}
                </div>
                <span className="text-[12px] font-semibold tracking-[.12em] text-teal uppercase">{s.group}</span>
                <h3 className="text-[27px] leading-[1.12] tracking-[-.015em] transition-colors duration-300 group-hover:text-teal">{s.title}</h3>
                <p className="line-clamp-3 text-[15px] leading-[1.65] text-muted">{s.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-1.5 text-[14.5px] font-semibold text-ink [&_svg]:transition-transform [&_svg]:duration-[400ms] [&_svg]:ease-out-soft group-hover:[&_svg]:translate-x-[5px]">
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
