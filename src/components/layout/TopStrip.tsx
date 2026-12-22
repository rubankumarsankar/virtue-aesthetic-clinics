import { publicClinic } from "@/lib/settings";
import { PhoneIcon } from "@/components/ui/Icons";
import SocialLinks from "./SocialLinks";

export default async function TopStrip() {
  const clinic = await publicClinic();
  return (
    <div className="top" role="region" aria-label="Clinic contact information">
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 44 }}>
        <span className="top-note">Consultations by appointment · Ambattur, Chennai</span>
        <span className="topr">
          <a href={clinic.phone.href} className="top-ic" aria-label={`Call ${clinic.phone.display}`} title={`Call ${clinic.phone.display}`}>
            <PhoneIcon size={15} />
            <span className="top-ic-t">{clinic.phone.display}</span>
          </a>
          <SocialLinks social={clinic.social} whatsapp={clinic.whatsapp} />
        </span>
      </div>
    </div>
  );
}
