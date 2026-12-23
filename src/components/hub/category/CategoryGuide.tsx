"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { HubCard } from "@/data/hubs/types";
import { LabelledLine, Tbc } from "../Tbc";
import { cx, h2, head, section } from "./ui";
import Words from "@/components/ui/Words";

type Props = {
  kicker: string;
  title: string;
  cards: readonly HubCard[];
};

const keyTargets = (i: number, last: number): Record<string, number> => ({
  ArrowDown: i === last ? 0 : i + 1,
  ArrowRight: i === last ? 0 : i + 1,
  ArrowUp: i === 0 ? last : i - 1,
  ArrowLeft: i === 0 ? last : i - 1,
  Home: 0,
  End: last,
});

/** Guidance: vertical tabs on the left, one focused panel on the right (all panels stay in the HTML). */
export default function CategoryGuide({ kicker, title, cards }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = keyTargets(i, cards.length - 1)[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="guidance" className={cx(section, "py-[130px]")}>
      <div className="wrap grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(48px,7vw,112px)] max-[960px]:grid-cols-[minmax(0,1fr)]">
        <div className="flex flex-col gap-11">
          <div className={cx(head, "rv")}>
            <span className="kick">{kicker}</span>
            <h2 className={h2}><Words text={title} /></h2>
          </div>
          <div className="rv flex flex-col border-l border-line" role="tablist" aria-orientation="vertical" aria-label={title}>
            {cards.map((c, i) => {
              const selected = active === i;
              return (
                <button
                  key={c.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`${uid}-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${uid}-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cx(
                    "relative cursor-pointer border-0 bg-transparent py-4 pr-0 pl-6 text-left font-display text-[21px] leading-[1.3] font-normal tracking-[-.01em] transition-colors duration-300 max-[640px]:text-[19px]",
                    "before:absolute before:top-2.5 before:bottom-2.5 before:-left-px before:w-0.5 before:bg-ink before:transition-transform before:duration-[450ms] before:ease-out-soft before:content-['']",
                    "focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                    selected ? "text-ink before:scale-y-100" : "text-muted before:scale-y-0 hover:text-ink",
                  )}
                >
                  {c.title}
                </button>
              );
            })}
          </div>
        </div>
        <div className="rv sticky top-[180px] max-[960px]:static">
          {cards.map((c, i) => (
            <div
              key={c.title}
              id={`${uid}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${i}`}
              hidden={active !== i}
              className={cx(
                "flex min-h-[380px] animate-[ct-in_.6s_cubic-bezier(.2,.8,.2,1)_both] flex-col gap-5 rounded-[32px] p-[clamp(32px,4vw,56px)] max-[960px]:min-h-0 [&[hidden]]:hidden",
                "bg-[linear-gradient(160deg,#F6F9F8,var(--mint))] shadow-[inset_0_0_0_1px_#E3ECEA]",
              )}
            >
              <h3 className="text-[clamp(30px,2.8vw,40px)] leading-[1.08] tracking-[-.02em]">{c.title}</h3>
              {c.text && (
                <p className="text-[17px] leading-[1.75] text-[#34514E]">
                  <Tbc text={c.text} />
                </p>
              )}
              {c.list && (
                <ul className="m-0 flex list-none flex-col p-0">
                  {c.list.map((li) => (
                    <li key={li} className="border-t border-line py-4 text-[16px] leading-[1.6] text-muted first:border-t-0 first:pt-1 [&_b]:font-semibold [&_b]:text-ink">
                      <LabelledLine text={li} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
