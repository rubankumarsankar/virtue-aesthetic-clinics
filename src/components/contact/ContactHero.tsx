import { publicClinic } from "@/lib/settings";
﻿
import Button from "@/components/ui/Button";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Crumbs, Title } from "@/components/ui/ClinicPage";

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
    <section className="wrap vc-intro vc-contact">
      <Crumbs current="Contact" />
      <div className="vc-grid">
        <div>
          <span className="vc-label">Contact us · Ambattur, Chennai</span>
          <h1>Contact <em>Virtue</em><br />Aesthetic Clinic,<br />Ambattur</h1>
          <p className="vc-lead">Call, message or visit us. We’re open every day, {schedule}.</p>
        </div>
        <div className="vc-stack">
          <Button href={phone.href ?? "#enquiry"}>Call {phone.display}</Button>
          <Button variant="b2" href={whatsapp.href ?? "#enquiry"}>WhatsApp Us</Button>
          <Button variant="b2" href={map.directionsUrl}>Get Directions</Button>
        </div>
      </div>
    </section>
    <section className="vc-mint vc-section">
      <div className="wrap">
        <Title label="Contact details">How to Reach Us</Title>
        <div className="vc-details">
          <a href={phone.href}>
            <i><PhoneIcon size={20}/></i><small>Call</small>
            <strong>{phone.display}</strong><span>Tap to call</span>
          </a>
          <a href={whatsapp.href}>
            <i><WhatsAppIcon size={20}/></i><small>WhatsApp</small>
            <strong>{whatsapp.display}</strong><span>Message us your question or preferred appointment time</span>
          </a>
          <div>
            <i><ClockIcon size={20}/></i><small>Opening hours</small>
            <strong>Monday to Sunday</strong><span>{schedule}</span>
          </div>
          <a href={map.directionsUrl} className="vc-address">
            <i><PinIcon size={20}/></i><small>Visit</small>
            <strong>{address}</strong><u>Get Directions →</u>
          </a>
          <a href={emailContact.href}>
            <i><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg></i>
            <small>Email</small><strong>{emailContact.display}</strong>
          </a>
        </div>
      </div>
    </section>
    <nav
      aria-label="Quick contact"
      className="hidden max-[760px]:fixed max-[760px]:inset-x-0 max-[760px]:bottom-0 max-[760px]:z-60 max-[760px]:grid max-[760px]:grid-cols-3 max-[760px]:gap-1.5 max-[760px]:bg-ink max-[760px]:p-2 max-[760px]:pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:flex-col [&_a]:items-center [&_a]:gap-1 [&_a]:rounded-[14px] [&_a]:py-2 [&_a]:font-body [&_a]:text-[12px] [&_a]:leading-normal [&_a]:font-semibold [&_a]:text-white [&_a]:no-underline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-gold [&_svg]:text-gold"
    >
      <a href={phone.href}><PhoneIcon size={20} />Call</a>
      <a href={whatsapp.href}><WhatsAppIcon size={20} />WhatsApp</a>
      <a href={map.directionsUrl}><PinIcon size={20} />Directions</a>
    </nav>
  </>;
}
