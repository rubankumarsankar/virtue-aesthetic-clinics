"use client";

import { useEffect, useRef, useState } from "react";
import { journeySteps } from "@/data/home";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";

const STEPS = journeySteps.length;
const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/**
 * Consultation journey as a horizontal scroll.
 * Desktop: the block pins (CSS sticky, see .jn-track in home-motion.css) and scrolling down slides
 * the row of step cards sideways, step 1 → 4, while each step's bar fills; then the page scrolls on.
 * Small screens: the row is a swipeable, snapping carousel. Clicking a step goes to its card either way.
 */
export default function Journey() {
  const [step, setStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const steps = stepsRef.current;
    if (!track || !sticky || !viewport || !rail || !steps) return;

    const setFills = (position: number) => {
      steps.querySelectorAll<HTMLElement>(".sbtn").forEach((btn, i) => {
        btn.style.setProperty("--fill", String(clamp01(position - i + 1)));
      });
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = track.offsetHeight - sticky.offsetHeight; // extra scroll the pin lasts for
      let position: number; // 0 … STEPS-1, which card is in view

      if (distance > 1) {
        // pinned: vertical scroll drives the horizontal slide
        const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
        const progress = clamp01((stickyTop - track.getBoundingClientRect().top) / distance);
        // last card ends flush with the content column's right edge
        const maxShift = Math.max(rail.scrollWidth - rail.clientWidth, 0);
        rail.style.transform = `translate3d(${-progress * maxShift}px,0,0)`;
        position = progress * (STEPS - 1);
      } else {
        // carousel: native horizontal scrolling
        rail.style.transform = "";
        const maxScroll = Math.max(viewport.scrollWidth - viewport.clientWidth, 1);
        position = (viewport.scrollLeft / maxScroll) * (STEPS - 1);
      }

      setFills(position);
      setStep(Math.min(STEPS - 1, Math.round(position)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    viewport.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      viewport.removeEventListener("scroll", schedule);
    };
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const card = railRef.current?.children[i];
    if (!track || !sticky || !viewport || !(card instanceof HTMLElement)) return;

    const distance = track.offsetHeight - sticky.offsetHeight;
    if (distance > 1) {
      const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const pinStart = track.getBoundingClientRect().top + window.scrollY - stickyTop;
      window.scrollTo({ top: pinStart + (i / (STEPS - 1)) * distance + 1 });
    } else {
      card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  return (
    <section className="sec hx-band" style={{ paddingBlock: 120, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">What to expect</span>
            <h2 className="h2" style={{ fontSize: 60, lineHeight: 1, fontWeight: 600 }}>
              <Words text="Your Consultation Journey at Virtue" />
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Knowing what to expect can make your first visit easier. Here is a simple overview of how to begin your consultation journey.
          </p>
        </div>

        <div ref={trackRef} className="jn-track" style={{ "--jn-steps": STEPS }}>
          <div ref={stickyRef} className="jn-sticky">
            <div ref={stepsRef} className="steps scrub rv" role="group" aria-label="Consultation steps" style={{ display: "flex", gap: 20 }}>
              {journeySteps.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  className={`sbtn ${i === step ? "on" : i < step ? "done" : ""}`}
                  aria-label={s.title}
                  aria-controls={`journey-step-${i}`}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className="bar">
                    <i />
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 600, letterSpacing: ".1em" }}>
                    <span className="img still relative h-[30px] w-11 flex-none overflow-hidden rounded-lg bg-mint" aria-hidden="true">
                      <Photo src={s.icon} alt="" sizes="48px" objectPosition="center top" />
                    </span>
                  </span>
                  <span className="st">{s.title}</span>
                </button>
              ))}
            </div>

            {/* Scrollable on small screens: focusable so keyboard users can scroll it too. */}
            <div ref={viewportRef} className="jn-viewport" tabIndex={0} role="region" aria-label="Your treatment journey, step by step">
              <div ref={railRef} className="jn-rail">
                {journeySteps.map((s, i) => (
                  <article
                    key={s.title}
                    id={`journey-step-${i}`}
                    className={`jn-card${i === step ? " on" : ""}`}
                    aria-label={`Step ${i + 1} of ${STEPS}: ${s.title}`}
                  >
                    <div className="flex flex-col gap-[22px]">
                      <div className="img still jn-bigicon relative h-[72px] w-[110px] overflow-hidden rounded-[22px] bg-mint" aria-hidden="true">
                        <Photo src={s.icon} alt="" sizes="120px" objectPosition="center top" />
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <h3 style={{ fontSize: 36, fontWeight: 600 }}>{s.title}</h3>
                      <p style={{ fontSize: 18, lineHeight: 1.65, color: "#4A5F5C" }}>{s.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <BookButton>Schedule a Consultation</BookButton>
            </div>
          </div>
          {/* scroll distance for the pin; must be content (not padding) so the sticky block stays pinned across it */}
          <div className="jn-spacer" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
