import Link from "next/link";
import BookButton from "@/components/booking/BookButton";

/** Teal booking band with a slow rotating glow. */
export default function HubCta({ title, text, bookLabel, extraLink }: { title: string; text: string; bookLabel: string; extraLink?: { label: string; href: string } }) {
  return (
    <section style={{ padding: "0 16px 16px" }}>
      <div className="cv-band cv-dark rv">
        <div className="cv-glow" aria-hidden="true" />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, maxWidth: 860, margin: "0 auto" }}>
          <span className="kick" style={{ color: "#F1E4D4" }}>
            Next step
          </span>
          <h2 className="h2" style={{ fontSize: "clamp(38px, 4.6vw, 64px)", lineHeight: 1, color: "#fff" }}>
            {title}
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "#E6EFED", maxWidth: 680 }}>{text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, paddingTop: 6 }}>
            <BookButton variant="b3" trackLocation="hub_cta">
              {bookLabel}
            </BookButton>
            <Link className="btn ghost" href="/contact">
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
