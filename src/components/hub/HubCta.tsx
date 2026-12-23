import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";
import Words from "@/components/ui/Words";
import { cx, hb } from "./hb";

const c = hb.cta;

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
    <section className={c.wrap}>
      {/* hb-cta: hook for the card lift in styles/motion.css */}
      <div className={cx("hb-cta rv", c.panel)}>
        <div className={c.glow} aria-hidden="true" />
        <div className={c.mark} aria-hidden="true">
          <span>V</span>
        </div>

        <div className={c.grid}>
          <div className={c.copy}>
            <div className={c.kicker}>
              <b>Next step</b>
            </div>
            <h2 className={cx("h2", c.title)}><Words text={title} /></h2>
            <p className={c.text}>{text}</p>
            {extraLink && (
              <Link className={c.extra} href={extraLink.href}>
                {extraLink.label}
              </Link>
            )}
          </div>

          <div className={c.card}>
            <span className={c.cardKicker}>Your consultation</span>
            <h3 className={c.cardTitle}>A clear conversation before any decision.</h3>
            <ul className={c.list}>
              {assurances.map((item) => (
                <li key={item} className={c.item}>
                  <span aria-hidden="true" className={c.tick}><CheckIcon size={13} /></span>
                  {item}
                </li>
              ))}
            </ul>
            <div className={c.actions}>
              <BookButton variant="b3" trackLocation={trackLocation}>
                {bookLabel}
              </BookButton>
              <Link className={cx("btn", c.ghost)} href="/contact">
                Contact the Clinic
              </Link>
            </div>
            <p className={c.note}>Consultations by appointment · Ambattur, Chennai</p>
          </div>
        </div>
      </div>
    </section>
  );
}
