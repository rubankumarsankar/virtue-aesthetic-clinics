import { publicClinic } from "@/lib/settings";
import { PhoneIcon } from "@/components/ui/Icons";
import SocialLinks from "./SocialLinks";

/* On narrow phones with three or more social icons, the call link drops its number and becomes a 40px icon button. */
export default async function TopStrip() {
  const clinic = await publicClinic();
  return (
    <div className="bg-ink-deep text-[13px] text-mist" role="region" aria-label="Clinic contact information">
      <div className="wrap flex min-h-11 items-center justify-between gap-4">
        <span className="max-[760px]:hidden">Consultations by appointment · Ambattur, Chennai</span>
        <span className="group/topr flex items-center gap-2 max-[760px]:w-full max-[760px]:justify-between max-[760px]:py-1">
          <a
            href={clinic.phone.href}
            className="inline-flex h-[30px] min-w-[30px] items-center justify-center gap-2 rounded-full bg-[rgba(255,255,255,.07)] px-2 text-mint no-underline transition-[background,color] duration-300 hover:bg-gold hover:text-ink max-[760px]:h-10 max-[420px]:group-has-[.clinic-social_a:nth-child(3)]/topr:w-10"
            aria-label={`Call ${clinic.phone.display}`}
            title={`Call ${clinic.phone.display}`}
          >
            <PhoneIcon size={15} />
            <span className="text-[13px] max-[420px]:group-has-[.clinic-social_a:nth-child(3)]/topr:hidden">{clinic.phone.display}</span>
          </a>
          <SocialLinks social={clinic.social} whatsapp={clinic.whatsapp} placement="top" />
        </span>
      </div>
    </div>
  );
}
