import Link from "next/link";
import { doctors } from "@/data/home";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";

/** Profile monogram beside the section intro and a profile card per doctor. */
export default function Doctors() {
  const [lead] = doctors;
  if (!lead) return null;
  const plural = doctors.length > 1;

  return (
    <section id="doctors" className="sec" style={{ paddingBlock: 120 }}>
      <div className="wrap grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(32px,5vw,64px)] max-[960px]:grid-cols-[minmax(0,1fr)]">
        {/* Only the monogram (no photo) hides below 960px, where it would sit alone above the intro. */}
        <Link href={lead.link} className={`rv relative block no-underline${lead.image ? "" : " max-[960px]:hidden"}`}>
          {/* Name as hidden text rather than aria-label, so the link name never conflicts with the visible initials. */}
          <span className="sr-only">{`${lead.name}, ${lead.role}`}</span>
          <div className="cv-glow" aria-hidden="true" style={{ width: 420, height: 420, left: "10%", top: "10%" }} />
          <div className={lead.image ? "img arch h-[560px] max-[960px]:h-[440px] max-[640px]:h-[380px]" : "img m-auto aspect-square w-[min(100%,240px)] rounded-full text-ink"} style={{ background: lead.bg, display: "grid", placeItems: "center" }}>
            {lead.image ? (
              <Photo src={lead.image.src} alt={lead.image.alt} sizes="(max-width: 960px) 100vw, 520px" objectPosition="center top" />
            ) : (
              <span aria-hidden="true" className="h2 text-[clamp(44px,6vw,84px)]">
                {lead.initials}
              </span>
            )}
          </div>
        </Link>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="kick">Our clinical team</span>
          <h2 className="h2" style={{ fontSize: "clamp(38px, 4.3vw, 62px)", lineHeight: 1.02 }}>
            Meet Our {plural ? "Doctors" : "Doctor"} at <em>Virtue</em> Aesthetic Clinic
          </h2>
          <p style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C" }}>
            Learn who you will meet and how your concerns, preferences and treatment options are discussed.
          </p>
          {doctors.map((d) => (
            <div key={d.name} className="flex flex-col gap-2.5 rounded-[28px] bg-mint p-8 max-[640px]:p-6">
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
