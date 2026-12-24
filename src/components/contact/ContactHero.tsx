import { publicClinic } from "@/lib/settings";
﻿
import Button from "@/components/ui/Button";
import EmailText from "@/components/ui/EmailText";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Crumbs, Title, cx, vcGrid, vcMint, vcSection } from "@/components/ui/ClinicPage";

const card = "flex flex-col items-start gap-3 rounded-[28px] border border-line p-7 text-[15px] no-underline max-[640px]:gap-2 max-[640px]:p-[21px]";
const linkCard = cx(card, "bg-white hover:border-teal");
const iconBox = "grid size-[52px] place-items-center rounded-2xl";
const icon = cx(iconBox, "bg-mint text-teal");

export default async function ContactHero() {
  const clinic = await publicClinic();
  const { phone, whatsapp, emailContact, map, address, openingHours } = clinic;
  const hours = openingHours[0];
  const time = (value: string) => {
    const [hour, minutes] = value.split(":");
    return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? "am" : "pm"}`;
  };
  const schedule = `${time(hours.opens)} – ${time(hours.closes)}`;
  return <>
    <section className="wrap vc-intro vc-contact pt-10 pb-14 max-[640px]:pb-10 max-[640px]:[&_.btn]:min-h-12">
      <Crumbs current="Contact" spacing="contact" />
      <div className={vcGrid("grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)] items-end", "gap-12 max-[960px]:gap-8 max-[640px]:gap-[22px]")}>
        <div>
          <span className="vc-label">Contact us · Ambattur, Chennai</span>
          <h1>Contact <em>Virtue</em><br />Aesthetic Clinic,<br />Ambattur</h1>
          <p className="vc-lead">Call, message or visit us. We’re open every day, {schedule}.</p>
        </div>
        <div className="vc-stack m-0 flex flex-col gap-2.5 max-[960px]:max-w-[480px]">
          <Button href={phone.href ?? "#enquiry"}>Call {phone.display}</Button>
          <Button variant="b2" href={whatsapp.href ?? "#enquiry"}>WhatsApp Us</Button>
          <Button variant="b2" href={map.directionsUrl}>Get Directions</Button>
        </div>
      </div>
    </section>
    <section className={cx(vcMint, vcSection("pt-20 pb-[100px] max-[960px]:py-16"))}>
      <div className="wrap">
        <Title label="Contact details">How to Reach Us</Title>
        <div className="vc-details mt-9 grid grid-cols-3 gap-x-4 gap-y-9 max-[960px]:grid-cols-1 max-[960px]:gap-4">
          <a href={phone.href} className={cx(card, "bg-ink text-white hover:border-teal")}>
            <i className={cx(iconBox, "bg-[#ffffff1c] text-gold")}><PhoneIcon size={20}/></i><small>Call</small>
            <strong>{phone.display}</strong><span>Tap to call</span>
          </a>
          <a href={whatsapp.href} className={linkCard}>
            <i className={icon}><WhatsAppIcon size={20}/></i><small>WhatsApp</small>
            <strong>{whatsapp.display}</strong><span>Message us your question or preferred appointment time</span>
          </a>
          <div className={cx(card, "bg-white text-ink")}>
            <i className={icon}><ClockIcon size={20}/></i><small>Opening hours</small>
            <strong>Monday to Sunday</strong><span>{schedule}</span>
          </div>
          <a href={map.directionsUrl} className={cx("vc-address col-span-2 max-[960px]:col-auto", linkCard)}>
            <i className={icon}><PinIcon size={20}/></i><small>Visit</small>
            <strong>{address}</strong><u>Get Directions →</u>
          </a>
          <a href={emailContact.href} className={linkCard}>
            <i className={icon}><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg></i>
            <small>Email</small><strong><EmailText value={emailContact.display} /></strong>
          </a>
        </div>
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
