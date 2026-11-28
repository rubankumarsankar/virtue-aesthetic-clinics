import BookButton from "@/components/booking/BookButton";
import type { HubCard } from "@/data/hubs/types";
import { LabelledLine, Tbc } from "./Tbc";

type Props = {
  kicker: string;
  title: string;
  cards: HubCard[];
  bookLabel?: string;
  columns?: 2 | 3;
  background?: string;
  /** Outline the cards (used on white backgrounds). */
  ring?: boolean;
};

/** Numbered info cards (expectations, choosing a treatment, sessions…). */
export default function HubCards({ kicker, title, cards, bookLabel, columns = 2, background = "#EEF4F2", ring }: Props) {
  return (
    <section className="sec" style={{ paddingBlock: 110, background }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 820 }}>
          <span className="kick">{kicker}</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            {title}
          </h2>
        </div>
        <div className={columns === 3 ? "hb-grid3" : "hb-grid2"}>
          {cards.map((c, i) => (
            <div key={c.title} className={`hb-chs rv${ring ? " ring" : ""}`}>
              <span className="hb-chn">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.title}</h3>
              {c.text && (
                <p>
                  <Tbc text={c.text} />
                </p>
              )}
              {c.list && (
                <ul className="hb-clist">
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
        {bookLabel && (
          <div className="rv">
            <BookButton trackLocation="hub_cards">{bookLabel}</BookButton>
          </div>
        )}
      </div>
    </section>
  );
}
