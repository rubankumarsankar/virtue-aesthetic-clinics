import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";

const assurances = ["Individual assessment", "Options explained clearly", "No obligation to proceed"];

/** Closing call to action: a light, centred panel so it reads apart from the dark footer below. */
export default function CategoryCta({ title, text, bookLabel }: { title: string; text: string; bookLabel: string }) {
  return (
    <section className="ct-cta-wrap">
      <div className="wrap">
        <div className="ct-cta rv">
          <span className="kick">Next step</span>
          <h2 className="h2">{title}</h2>
          <p>{text}</p>
          <div className="ct-cta-actions">
            <BookButton trackLocation="hub_cta">{bookLabel}</BookButton>
            <Link className="btn ct-ghost" href="/contact">
              Contact the clinic
            </Link>
          </div>
          <ul className="ct-assure">
            {assurances.map((a) => (
              <li key={a}>
                <CheckIcon size={13} /> {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
