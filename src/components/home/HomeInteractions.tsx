"use client";

import { useEffect } from "react";

/** Buttons that lean towards the pointer. */
const MAGNETIC = ".hx-hero .btn, .hfx .btn";
/** Cards that tilt in 3D under the pointer. */
const TILT = ".hfx .doc-g > .rv, .hfx #stories .card-pad, .hfx .jn-card, .hfx .cv-gal.photo .cv-tile, .hfx .cv-fcard, .hfx .cv-hcard, .hfx .blog-card";
/** Dark sections with a soft light that follows the pointer. */
const SPOT = ".hx-spot";
/** Headings revealed word by word. */
const HEADINGS = ".hfx h2.h2";

const MAGNET_PULL = 0.3;
const TILT_DEG = 7;

/**
 * Home page "feel" layer, all progressive enhancement (nothing depends on it to show content):
 * - section headings reveal word by word as they enter the viewport;
 * - on mouse/trackpad devices: magnetic buttons, 3D-tilting cards and a pointer spotlight on dark bands.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export default function HomeInteractions() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];

    // ---- word-by-word headings (words are pre-split on the server by <Words>) ----
    const headings = [...document.querySelectorAll<HTMLElement>(HEADINGS)].filter((h) => h.querySelector(".hx-w"));
    headings.forEach((h) => h.classList.add("hx-words"));
    const headingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          headingObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    headings.forEach((h) => headingObserver.observe(h));
    cleanups.push(() => {
      headingObserver.disconnect();
      headings.forEach((h) => h.classList.remove("hx-words"));
    });

    // ---- pointer effects (fine pointers only) ----
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let frame = 0;
      let last: PointerEvent | null = null;

      const reset = (el: HTMLElement) => {
        el.style.removeProperty("translate");
        el.style.removeProperty("transform");
      };
      let magnet: HTMLElement | null = null;
      let tilt: HTMLElement | null = null;

      const apply = () => {
        frame = 0;
        const e = last;
        if (!e || !(e.target instanceof Element)) return;

        const nextMagnet = e.target.closest<HTMLElement>(MAGNETIC);
        if (magnet && magnet !== nextMagnet) reset(magnet);
        magnet = nextMagnet;
        if (magnet) {
          const r = magnet.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          magnet.style.translate = `${dx * MAGNET_PULL}px ${dy * MAGNET_PULL}px`;
        }

        const nextTilt = e.target.closest<HTMLElement>(TILT);
        if (tilt && tilt !== nextTilt) {
          tilt.classList.remove("hx-tilting");
          reset(tilt);
        }
        tilt = nextTilt;
        if (tilt) {
          const r = tilt.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          tilt.classList.add("hx-tilting");
          tilt.style.transform = `perspective(1000px) rotateX(${-py * TILT_DEG}deg) rotateY(${px * TILT_DEG}deg)`;
          tilt.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
          tilt.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
        }

        const spot = e.target.closest<HTMLElement>(SPOT);
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
          spot.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      };

      const onMove = (e: PointerEvent) => {
        last = e;
        if (!frame) frame = requestAnimationFrame(apply);
      };
      const onLeave = () => {
        if (magnet) reset(magnet);
        if (tilt) {
          tilt.classList.remove("hx-tilting");
          reset(tilt);
        }
        magnet = tilt = null;
      };

      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        cancelAnimationFrame(frame);
        document.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        onLeave();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
