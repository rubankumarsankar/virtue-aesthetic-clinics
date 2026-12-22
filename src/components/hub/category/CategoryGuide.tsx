"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { HubCard } from "@/data/hubs/types";
import { LabelledLine, Tbc } from "../Tbc";

type Props = {
  kicker: string;
  title: string;
  cards: HubCard[];
};

/** Guidance: vertical tabs on the left, one focused panel on the right (all panels stay in the HTML). */
export default function CategoryGuide({ kicker, title, cards }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = cards.length - 1;
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="guidance" className="ct-sec ct-guide">
      <div className="wrap ct-guide-grid">
        <div className="ct-guide-side">
          <div className="ct-head rv">
            <span className="kick">{kicker}</span>
            <h2 className="h2 ct-h2">{title}</h2>
          </div>
          <div className="ct-tabs rv" role="tablist" aria-orientation="vertical" aria-label={title}>
            {cards.map((c, i) => (
              <button
                key={c.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls={`${uid}-panel-${i}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
        <div className="ct-panels rv">
          {cards.map((c, i) => (
            <div key={c.title} id={`${uid}-panel-${i}`} role="tabpanel" aria-labelledby={`${uid}-tab-${i}`} hidden={active !== i} className="ct-panel">
              <h3>{c.title}</h3>
              {c.text && (
                <p>
                  <Tbc text={c.text} />
                </p>
              )}
              {c.list && (
                <ul>
                  {c.list.map((li) => (
                    <li key={li}>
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
