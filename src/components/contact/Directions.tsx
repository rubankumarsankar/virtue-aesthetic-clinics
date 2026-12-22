import Link from "next/link";
import Button from "@/components/ui/Button";
import { Title } from "@/components/ui/ClinicPage";
import { clinic } from "@/data/site";

export default function Directions() {
  return <section id="directions" className="vc-section vc-mint">
    <div className="wrap">
      <Title label="Directions">Find the Clinic</Title>
      <p>We’re in Venkatapuram, Ambattur.</p>
      <div className="vc-map">
        <span aria-hidden="true">Virtue Aesthetic Clinic &middot; Venkatapuram</span>
        <iframe title="Map to Virtue Aesthetic Clinic, Ambattur" src={clinic.map.embedUrl}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="vc-actions">
        <Button href={clinic.map.directionsUrl}>Get Directions</Button>
        <span>Prefer to learn more first? <Link href="/doctors">Meet Our Doctors</Link></span>
      </div>
    </div>
  </section>;
}
