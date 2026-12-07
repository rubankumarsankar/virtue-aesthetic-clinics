import Link from "next/link";
import { doctors } from "@/data/home";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";

/** Arch portrait (with a slow glow) beside the section intro and a profile card per doctor. */
export default function Doctors() {
  const [lead] = doctors;
  if (!lead) return null;
  const plural = doctors.length > 1;

  return (
    <section id="doctors" className="sec" style={{ paddingBlock: 120 }}>
      <div className="wrap doc-g2">
        {/* Mockup portrait: replace the image with the doctor's approved headshot before publishing */}
        <Link href={lead.link} className="rv" aria-label={`${lead.name}, ${lead.role}`} style={{ display: "block", position: "relative", textDecoration: "none" }}>
          <div className="cv-glow" aria-hidden="true" style={{ width: 420, height: 420, left: "10%", top: "10%" }} />
          <div className="img arch doc-arch" style={{ background: lead.bg }}>
            <Photo src={lead.image.src} alt={lead.image.alt} sizes="(max-width: 960px) 100vw, 520px" objectPosition="center top" />
          </div>
        </Link>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="kick">Our clinical team</span>
          <h2 className="h2" style={{ fontSize: "clamp(38px, 4.3vw, 62px)", lineHeight: 1.02 }}>
            Meet Our {plural ? "Doctors" : "Doctor"} at <em>Virtue</em> Aesthetic Clinic
          </h2>
          <p style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C" }}>
            The right consultation starts with understanding who is involved in your care. Get to know the clinical team at Virtue
            Aesthetic Clinic, including their verified qualifications, professional experience and areas of practice.
          </p>
          {doctors.map((d) => (
            <div key={d.name} className="doc-card">
              <span className="kick">{d.role}</span>
              <h3 style={{ fontSize: 40, lineHeight: 1.08 }}>{d.name}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: "#4A5F5C" }}>{d.text}</p>
              <div style={{ paddingTop: 6 }}>
                <Button href={d.link}>View Doctor Profile</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
