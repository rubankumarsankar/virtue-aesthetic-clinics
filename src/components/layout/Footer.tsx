import SocialLinks from "./SocialLinks";
import { publicClinic } from "@/lib/settings";
import Image from "next/image";
import Link from "next/link";
import { bodyFaceContouring, categories, quickLinks } from "@/data/home";

import SmartLink from "@/components/ui/SmartLink";

// Static on purpose: `new Date()` in a prerendered Server Component breaks Cache Components.
const COPYRIGHT_YEAR = 2026;

const headingStyle = { fontFamily: "var(--body)", fontSize: 12.5, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: "#D9B98A", paddingBottom: 6 } as const;
const columnStyle = { display: "flex", flexDirection: "column", gap: 12 } as const;
const infoStyle = { fontSize: 14, color: "#C9DBD7" } as const;

export default async function Footer() {
  const clinic = await publicClinic();
  return (
    <footer className="foot" style={{ background: "#0F2624", color: "#fff", padding: "80px 0 32px" }}>
      <span className="foot-line" aria-hidden="true" />
      <div className="cv-glow" aria-hidden="true" />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <div className="foot-g" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.4fr) repeat(3, minmax(0, 1fr))", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Image
              src="/images/brand/logo-light.png"
              alt="Virtue Aesthetic Clinic"
              className="foot-logo"
              width={104}
              height={60}
              style={{ height: 60, width: "auto", alignSelf: "flex-start" }}
            />
            <span style={{ fontSize: 15, fontWeight: 600 }}>Virtue Aesthetic Clinic</span>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#C9DBD7", maxWidth: 300 }}>
              Skin, hair and aesthetic consultation services in Ambattur, Chennai.
            </p>
            <SocialLinks social={clinic.social} whatsapp={clinic.whatsapp} />
          </div>

          <div style={columnStyle}>
            <h2 style={headingStyle}>Quick Links</h2>
            {quickLinks.map((q) => (
              <SmartLink key={q.label} href={q.link}>
                {q.label}
              </SmartLink>
            ))}
          </div>

          <div style={columnStyle}>
            <h2 style={headingStyle}>Treatments</h2>
            {categories
              .filter((c) => !c.subLinks)
              .map((c) => (
                <Link key={c.title} href={c.link}>
                  {c.title}
                </Link>
              ))}
            {/* Body & Face Contouring is a label (no hub page) grouping three standalone pages */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontSize: 14, color: "#fff" }}>{bodyFaceContouring.label}</span>
              {bodyFaceContouring.links.map((l) => (
                <Link key={l.label} href={l.link} style={{ paddingLeft: 12, borderLeft: "1px solid rgba(255,255,255,.18)" }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <address style={{ ...columnStyle, fontStyle: "normal" }}>
            <h2 style={headingStyle}>Contact</h2>
            <span style={infoStyle}>{clinic.address}</span>
            {clinic.phone.href ? <a href={clinic.phone.href}>{clinic.phone.display}</a> : <span style={infoStyle}>{clinic.phone.display}</span>}
            <a href={clinic.emailContact.href}>{clinic.emailContact.display}</a>
            <span style={infoStyle}>{clinic.hours}</span>
          </address>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 16,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,.12)",
            fontSize: 13,
            color: "#C9DBD7",
          }}
        >
          <span>© {COPYRIGHT_YEAR} Virtue Aesthetic Clinic. All rights reserved.</span>
          <span className="foot-credit">
            Designed &amp; developed by{" "}
            <a href="https://www.virginiabusinesssolutions.in/" target="_blank" rel="noopener" data-track="footer_credit_click">
              VBS
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
