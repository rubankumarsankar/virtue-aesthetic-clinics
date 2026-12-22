"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Dark sections with a soft light that follows the pointer. */
const SPOT = ".hx-spot";
/** Headings revealed word by word. */
const HEADINGS = ".hfx h2.h2";

/**
 * Site-wide "feel" layer (mounted once in SiteChrome, re-run on every navigation), all progressive
 * enhancement (nothing depends on it to show content):
 * - section headings reveal word by word as they enter the viewport;
 * - on mouse/trackpad devices: a pointer spotlight on dark bands.
 * Card and button hovers are plain CSS lifts (see the "minimal hover" block in home-motion.css).
 * Skipped entirely for visitors who prefer reduced motion.
 */
export default function MotionInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];

    // ---- word-by-word headings (words are pre-split on the server by <Words>) ----
    const headings = [...document.querySelectorAll<HTMLElement>(HEADINGS)].filter((h) => h.querySelector(".hx-w"));
    const animations: Animation[] = [];
    const headingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.querySelectorAll(".hx-w").forEach((word, index) => {
            animations.push(word.animate(
              [{ opacity: 0, transform: "translateY(0.5em)" }, { opacity: 1, transform: "none" }],
              { duration: 700, delay: index * 45, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
            ));
          });
          headingObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    headings.forEach((h) => headingObserver.observe(h));

    // ---- motion budget: ambient loops (spinning badges, bobbing cards, marquees) only run while on screen ----
    const loops = new Map<Element, CSSAnimation[]>();
    for (const animation of document.getAnimations()) {
      if (!(animation instanceof CSSAnimation) || animation.effect?.getTiming().iterations !== Infinity) continue;
      const target = (animation.effect as KeyframeEffect | null)?.target;
      if (target instanceof Element) loops.set(target, [...(loops.get(target) ?? []), animation]);
    }
    const loopObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          for (const animation of loops.get(entry.target) ?? []) {
            if (entry.isIntersecting) animation.play();
            else animation.pause();
          }
        }
      },
      { rootMargin: "100px 0px" },
    );
    loops.forEach((_, target) => loopObserver.observe(target));
    cleanups.push(() => {
      loopObserver.disconnect();
      loops.forEach((list) => list.forEach((animation) => animation.play()));
    });
    cleanups.push(() => {
      headingObserver.disconnect();
      animations.forEach((animation) => animation.cancel());
    });

    // ---- pointer spotlight on dark bands (fine pointers only) ----
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let frame = 0;
      let last: PointerEvent | null = null;

      const apply = () => {
        frame = 0;
        const e = last;
        if (!e || !(e.target instanceof Element)) return;
        const spot = e.target.closest<HTMLElement>(SPOT);
        if (!spot) return;
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      const onMove = (e: PointerEvent) => {
        last = e;
        if (!frame) frame = requestAnimationFrame(apply);
      };

      document.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(frame);
        document.removeEventListener("pointermove", onMove);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
