import type { ReactNode } from "react";
import EmailText from "@/components/ui/EmailText";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Title, cx, vcMint, vcSection } from "@/components/ui/ClinicPage";
import { publicClinic } from "@/lib/settings";
import EnquiryForm from "./EnquiryForm";
import { scheduleText } from "./schedule";

const row = "grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 py-5 text-ink no-underline";

function Detail({ icon, label, href, children }: { icon: ReactNode; label: string; href?: string; children: ReactNode }) {
  const body = (
    <>
      <i className="grid size-11 place-items-center rounded-full border border-line bg-white text-teal">{icon}</i>
      <div className="min-w-0">
        <small>{label}</small>
        {children}
      </div>
    </>
  );
  return (
    <li className="border-b border-line">
      {href ? <a href={href} className={cx(row, "group")}>{body}</a> : <div className={row}>{body}</div>}
    </li>
  );
}

/**
 * Straight after the hero: how to reach the clinic on the left, the enquiry form on the right. On phones the
 * heading comes first, then the form, then the contact details (the bottom bar already offers call and WhatsApp).
 */
export default async function EnquirySection() {
  const { phone, whatsapp, emailContact, map, address, openingHours } = await publicClinic();

  return (
    <section id="enquiry" className={cx(vcMint, vcSection("pt-24 pb-[110px] max-[960px]:py-16"))}>
      <div className="wrap vc-grid vc-enquiry grid grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] items-start gap-x-20 gap-y-10 max-[1100px]:gap-x-12 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-y-8">
        <div className="min-[961px]:sticky min-[961px]:top-[120px] max-[960px]:contents">
          <div className="max-[960px]:order-1">
            <Title label="Get in touch">Send Us an Enquiry</Title>
            <p className="max-w-[420px]">Tell us what you’d like help with. Our team will call you back during clinic hours to arrange a consultation.</p>
          </div>

          <ul className="vc-details m-0 mt-10 list-none border-t border-line p-0 max-[960px]:order-3 max-[960px]:mt-0">
            <Detail icon={<PhoneIcon size={18} />} label="Call" href={phone.href}>
              <strong>{phone.display}</strong>
            </Detail>
            <Detail icon={<WhatsAppIcon size={18} />} label="WhatsApp" href={whatsapp.href}>
              <strong>{whatsapp.display}</strong>
              <span>Message us your question or a preferred time</span>
            </Detail>
            <Detail icon={<MailIcon size={18} />} label="Email" href={emailContact.href}>
              <strong><EmailText value={emailContact.display} /></strong>
            </Detail>
            <Detail icon={<ClockIcon size={18} />} label="Opening hours">
              <strong>Every day</strong>
              <span>{scheduleText(openingHours[0])}</span>
            </Detail>
            <Detail icon={<PinIcon size={18} />} label="Visit" href={map.directionsUrl}>
              <span className="vc-address">{address}</span>
              <u>Get directions →</u>
            </Detail>
          </ul>
        </div>

        <div className="min-w-0 max-[960px]:order-2">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
