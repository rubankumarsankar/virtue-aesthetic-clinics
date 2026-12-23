import FaqList from "@/components/ui/FaqList";
import { Tbc } from "./Tbc";
import Words from "@/components/ui/Words";
import { faq } from "@/components/ui/canvas";

type Props = {
  title: string;
  faqs: readonly { q: string; a: string }[];
  kicker?: string;
  /** Short line under the heading. */
  note?: string;
};

/** FAQ section: sticky heading on the left, native <details> questions on the right. */
export default function HubFaq({ title, faqs, kicker = "FAQs", note }: Props) {
  return (
    <section id="faqs" className="sec" style={{ paddingBlock: "90px 110px" }}>
      <div className={`wrap ${faq.grid}`}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="kick">{kicker}</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02 }}>
            <Words text={title} />
          </h2>
          {note && <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A5F5C" }}>{note}</p>}
        </div>
        <FaqList faqs={faqs.map((f) => ({ q: f.q, a: <Tbc text={f.a} /> }))} />
      </div>
    </section>
  );
}
