import type { ReactNode } from "react";
import { Tbc } from "./Tbc";
import Words from "@/components/ui/Words";
import { hb } from "./hb";

/** Two-column intro: kicker + heading on the left, lead paragraphs (first one emphasised) on the right. */
export default function HubIntro({
  kicker,
  title,
  paragraphs,
  padding = 100,
  after,
}: {
  kicker: string;
  title: string;
  paragraphs: string[];
  padding?: number | string;
  after?: ReactNode;
}) {
  return (
    <section className="sec" style={{ paddingBlock: padding }}>
      <div className="wrap g2 rv" style={{ display: "grid", gridTemplateColumns: "minmax(0, .9fr) minmax(0, 1.1fr)", gap: 64, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="kick">{kicker}</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            <Words text={title} />
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className={hb.lead}>
            {paragraphs.map((t) => (
              <p key={t}>
                <Tbc text={t} />
              </p>
            ))}
          </div>
          {after}
        </div>
      </div>
    </section>
  );
}
