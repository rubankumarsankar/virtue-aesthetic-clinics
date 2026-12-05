import Link from "next/link";
import { doctors } from "@/data/home";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionIntro from "@/components/ui/SectionIntro";

export default function Doctors() {
  const title = doctors.length > 1 ? "Meet Our Doctors at Virtue Aesthetic Clinic" : "Meet Our Doctor at Virtue Aesthetic Clinic";

  return (
    <section id="doctors" className="sec" style={{ paddingBlock: 120 }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <SectionIntro
          maxWidth={760}
          kicker="Our clinical team"
          title={title}
          text="The right consultation starts with understanding who is involved in your care. Get to know the clinical team at Virtue Aesthetic Clinic, including their verified qualifications, professional experience and areas of practice."
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {doctors.map((d) => (
            <article key={d.name} className="doc-one rv">
              {/* Mockup portrait: replace d.image with the doctor's approved headshot before publishing */}
              <Link href={d.link} className="img doc-one-photo" tabIndex={-1} aria-hidden="true" style={{ background: d.bg }}>
                <Photo src={d.image.src} alt={d.image.alt} sizes="(max-width: 960px) 100vw, 560px" objectPosition="center top" />
              </Link>
              <div className="doc-one-body">
                <span className="kick">{d.role}</span>
                <h3 style={{ fontSize: 48, lineHeight: 1.02, fontWeight: 600 }}>{d.name}</h3>
                <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C", maxWidth: 520 }}>{d.text}</p>
                <div style={{ paddingTop: 8 }}>
                  <Button href={d.link}>View Doctor Profile</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
