"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** Blocks that reveal with the shared hxIn pose (grids whose children animate are skipped). */
const CONTENT = ".rv:not(.gal):not(.steps):not(.loc-g), .gal > .gc, .steps > *, .loc-g > *";
const PHOTOS = ".img:not(.bob):not(.par):not(.still)";
const BANDS = ".hx-band";

/**
 * Wraps every public page's content (class .hfx, styled in styles/home-motion.css) and renders the
 * reading-progress bar. Browsers with CSS scroll-driven animations need nothing else from here.
 * Elsewhere this marks the wrapper .hx-js, tags content blocks .hx-t, and adds .in to each
 * animated element as it scrolls into view, so the same reveals play once via CSS transitions.
 * Re-runs on every client-side navigation. Without JavaScript, or with reduced motion, content simply shows.
 */
export default function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = ref.current;
    if (!root || CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const content = root.querySelectorAll(CONTENT);
    content.forEach((el) => el.classList.add("hx-t"));
    root.classList.add("hx-js");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    root.querySelectorAll(`${CONTENT}, ${PHOTOS}, ${BANDS}`).forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("hx-js");
      content.forEach((el) => el.classList.remove("hx-t"));
    };
  }, [pathname]);

  return (
    <div ref={ref} className="hfx">
      <div className="hx-progress" aria-hidden="true" />
      {children}
    </div>
  );
}
