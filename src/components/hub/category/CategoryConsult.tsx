import BookButton from "@/components/booking/BookButton";

type Props = {
  steps: { title: string; text: string }[];
  bookLabel: string;
};

/** "Your visit": the one dark band on the page; steps sit in columns divided by hairlines. */
export default function CategoryConsult({ steps, bookLabel }: Props) {
  return (
    <section id="consultation" className="ct-sec ct-consult">
      <div className="wrap">
        <div className="ct-split-head rv">
          <div className="ct-head">
            <span className="kick">Your first visit</span>
            <h2 className="h2 ct-h2">
              How a consultation <em>works</em>
            </h2>
          </div>
          <div className="ct-consult-side">
            <p className="ct-sub">Nothing is decided until you have understood your options.</p>
            <BookButton variant="b3" trackLocation="hub_consult">
              {bookLabel}
            </BookButton>
          </div>
        </div>
        <ol className="ct-steps">
          {steps.map((s) => (
            <li key={s.title} className="ct-step rv">
              <span className="ct-step-rule" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
