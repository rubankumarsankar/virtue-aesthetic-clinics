import Link from "next/link";
import Button from "@/components/ui/Button";
import { Title, cx, vcActions, vcMint, vcSection } from "@/components/ui/ClinicPage";
import { clinic } from "@/data/site";

export default function Directions() {
  return <section id="directions" className={cx(vcSection(), vcMint)}>
    <div className="wrap">
      <Title label="Directions">Find the Clinic</Title>
      <p>We’re in Venkatapuram, Ambattur.</p>
      <div className="vc-map relative mt-7 h-[400px] overflow-hidden rounded-[32px] border border-line bg-[#eaf1ef] bg-[url(/images/contact/location.svg)] bg-cover bg-center bg-no-repeat max-[640px]:h-[340px]">
        <span aria-hidden="true" className="absolute top-[24%] left-1/2 -translate-x-1/2 -translate-y-full rounded-[14px] bg-white px-4 py-2.5 font-body text-[clamp(12px,2vw,14px)] leading-[normal] font-semibold whitespace-nowrap text-ink">Virtue Aesthetic Clinic &middot; Venkatapuram</span>
        <iframe title="Map to Virtue Aesthetic Clinic, Ambattur" src={clinic.map.embedUrl}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 size-full border-0" />
      </div>
      <div className={cx(vcActions(), "justify-between text-[16px]")}>
        <Button href={clinic.map.directionsUrl}>Get Directions</Button>
        <span>Prefer to learn more first? <Link href="/doctors">Meet Our Doctors</Link></span>
      </div>
    </div>
  </section>;
}
