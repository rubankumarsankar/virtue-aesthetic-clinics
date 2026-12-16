import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";

type Props = {
  title: string;
  text: string;
  bookLabel: string;
  extraLink?: { label: string; href: string };
  trackLocation?: string;
};

const assurances = ["Individual assessment", "Options explained clearly", "No obligation to proceed"];

/** Shared closing CTA: editorial message plus a compact consultation-assurance panel. */
export default function HubCta({ title, text, bookLabel, extraLink, trackLocation = "hub_cta" }: Props) {
  return (
    <section className="hb-cta-wrap">
      <div className="hb-cta rv">
        <div className="hb-cta-glow" aria-hidden="true" />
        <div className="hb-cta-mark" aria-hidden="true">
          <span>V</span>
        </div>

        <div className="hb-cta-grid">
          <div className="hb-cta-copy">
            <div className="hb-cta-kicker">
              <span>01</span>
              <i aria-hidden="true" />
              <b>Next step</b>
            </div>
            <h2 className="h2">{title}</h2>
            <p>{text}</p>
            {extraLink && (
              <Link className="hb-cta-extra" href={extraLink.href}>
                {extraLink.label}
              </Link>
            )}
          </div>

          <div className="hb-cta-card">
            <span className="hb-cta-card-kicker">Your consultation</span>
            <h3>A clear conversation before any decision.</h3>
            <ul>
              {assurances.map((item) => (
                <li key={item}>
                  <span aria-hidden="true"><CheckIcon size={13} /></span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="hb-cta-actions">
              <BookButton variant="b3" trackLocation={trackLocation}>
                {bookLabel}
              </BookButton>
              <Link className="btn hb-cta-ghost" href="/contact">
                Contact the Clinic
              </Link>
            </div>
            <p className="hb-cta-note">Consultations by appointment · Ambattur, Chennai</p>
          </div>
        </div>
      </div>
    </section>
  );
}
