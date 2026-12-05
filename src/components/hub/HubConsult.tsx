import BookButton from "@/components/booking/BookButton";

type Props = {
  steps: { title: string; text: string }[];
  bookLabel: string;
};

/** "How a Consultation Works": three numbered steps on a dark band, between the assessment and the expectations. */
export default function HubConsult({ steps, bookLabel }: Props) {
  return (
    <section className="sec hb-consult" style={{ paddingBlock: 110 }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              Your first visit
            </span>
            <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
              How a Consultation <span style={{ color: "#D9B98A", fontStyle: "italic" }}>Works</span>
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#C9DBD7" }}>
            Three simple steps. Nothing is decided until you have understood your options.
          </p>
        </div>
        <ol className="hb-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="hb-step rv">
              <span className="hb-snum" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="rv">
          <BookButton variant="b3" trackLocation="hub_consult">
            {bookLabel}
          </BookButton>
        </div>
      </div>
    </section>
  );
}
