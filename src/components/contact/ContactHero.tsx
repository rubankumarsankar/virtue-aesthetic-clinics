import Image from "next/image";
import { publicClinic } from "@/lib/settings";
import Button from "@/components/ui/Button";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Crumbs, vcActions, vcGrid } from "@/components/ui/ClinicPage";
import { scheduleText } from "./schedule";

export default async function ContactHero() {
  const clinic = await publicClinic();
  const { phone, whatsapp, map, openingHours } = clinic;
  const schedule = scheduleText(openingHours[0]);
  return <>
    <section className="wrap vc-intro vc-contact pt-10 pb-20 max-[960px]:pb-14 max-[640px]:pb-10 max-[640px]:[&_.btn]:min-h-12">
      <Crumbs current="Contact" spacing="contact" />
      <div className={vcGrid("grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] items-center", "gap-16 max-[1100px]:gap-10 max-[960px]:gap-9")}>
        <div>
          <span className="vc-label">Contact us · Ambattur, Chennai</span>
          <h1>Contact <em>Virtue</em> Aesthetic Clinic, Ambattur</h1>
          <p className="vc-lead">Call, WhatsApp or visit us, or send an enquiry and our team will call you back.</p>
          <div className={vcActions("mt-9 max-[640px]:mt-7")}>
            <Button href="#enquiry">Send an Enquiry</Button>
            <Button variant="b2" href={phone.href ?? "#enquiry"}>Call {phone.display}</Button>
          </div>
        </div>
        <figure className="relative m-0">
          <Image
            className="vc-interior block aspect-[4/3] h-auto w-full rounded-[32px] object-cover max-[960px]:aspect-[21/9] max-[960px]:object-[50%_70%] max-[640px]:aspect-[2/1] max-[640px]:rounded-[22px]"
            src="/images/about/waiting-room-art.webp"
            alt="Illustration of the waiting area at Virtue Aesthetic Clinic"
            width={1600}
            height={900}
            sizes="(max-width: 960px) 100vw, 46vw"
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
          <figcaption className="absolute bottom-5 left-5 flex items-center gap-3 rounded-[18px] bg-white/95 py-3 pr-5 pl-3 shadow-[0_18px_40px_-24px_#17353288] backdrop-blur max-[640px]:bottom-3 max-[640px]:left-3">
            <i className="grid size-10 place-items-center rounded-full bg-ink text-gold"><ClockIcon size={18} /></i>
            <span className="flex flex-col font-body leading-[1.3]">
              <strong className="text-[15px] font-semibold text-ink">Open every day</strong>
              <span className="text-[13.5px] text-muted">{schedule}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
    <nav
      aria-label="Quick contact"
      className="hidden max-[760px]:fixed max-[760px]:inset-x-0 max-[760px]:bottom-0 max-[760px]:z-60 max-[760px]:grid max-[760px]:grid-cols-3 max-[760px]:gap-1.5 max-[760px]:bg-ink max-[760px]:p-2 max-[760px]:pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:flex-col [&_a]:items-center [&_a]:gap-1 [&_a]:rounded-[14px] [&_a]:py-2 [&_a]:font-body [&_a]:text-[12px] [&_a]:leading-[normal] [&_a]:font-semibold [&_a]:text-white [&_a]:no-underline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-gold [&_svg]:text-gold"
    >
      <a href={phone.href}><PhoneIcon size={20} />Call</a>
      <a href={whatsapp.href}><WhatsAppIcon size={20} />WhatsApp</a>
      <a href={map.directionsUrl}><PinIcon size={20} />Directions</a>
    </nav>
  </>;
}
