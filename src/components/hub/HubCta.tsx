import Link from "next/link";
import BookButton from "@/components/booking/BookButton";

/** Teal closing band with pulsing rings. */
export default function HubCta({ title, text, bookLabel, extraLink }: { title: string; text: string; bookLabel: string; extraLink?: { label: string; href: string } }) {
  return (
    <section style={{ padding: "0 16px 16px" }}>
      <div className="hb-cta rv">
        <div className="hb-pulse" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, maxWidth: 840, margin: "0 auto" }}>
          <span className="kick" style={{ color: "#F1E4D4" }}>
            Next step
          </span>
          <h2 className="h2" style={{ fontSize: 58, lineHeight: 1, fontWeight: 600, color: "#fff" }}>
            {title}
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "#E6EFED" }}>{text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, paddingTop: 6 }}>
            <BookButton variant="b3" trackLocation="hub_cta">
              {bookLabel}
            </BookButton>
            <Link className="btn hb-cta-ghost" href="/contact">
              Contact the Clinic
            </Link>
          </div>
          {extraLink && (
            <Link href={extraLink.href} style={{ color: "#fff", fontWeight: 600, fontSize: 15, textUnderlineOffset: 5 }}>
              {extraLink.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
