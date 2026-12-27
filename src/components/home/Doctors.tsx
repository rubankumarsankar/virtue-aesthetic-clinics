import { doctors } from "@/data/home";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";

export default function Doctors() {
  if (doctors.length === 0) return null;
  const plural = doctors.length > 1;

  return (
    <section id="doctors" className="sec" style={{ paddingBlock: 120 }}>
      <div className="wrap grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(32px,5vw,64px)] max-[960px]:grid-cols-[minmax(0,1fr)]">
        <figure className="rv m-0 max-[960px]:order-last">
          <div className="img arch h-[560px] bg-mint max-[960px]:h-[440px] max-[640px]:h-[340px]">
            <Photo
              src="/images/doctors/consultation-illustration.webp"
              alt="Clinician and patient reviewing a tablet during a consultation"
              sizes="(max-width: 960px) 100vw, 520px"
            />
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">AI-generated consultation illustration</figcaption>
        </figure>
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
                <Button href={d.link}>View Doctor Profile<span className="sr-only"> for {d.name}</span></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
