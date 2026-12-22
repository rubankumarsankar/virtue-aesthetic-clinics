import type { ReactNode } from "react";
import { clinic } from "@/data/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icons";

const socialIcons: Record<keyof typeof clinic.social, { label: string; icon: ReactNode }> = {
  instagram: { label: "Instagram", icon: <InstagramIcon size={15} /> },
  facebook: { label: "Facebook", icon: <FacebookIcon size={15} /> },
  youtube: { label: "YouTube", icon: <YoutubeIcon size={15} /> },
};

export default function TopStrip() {
  // only profiles with a URL in src/data/site.ts are shown
  const social = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((k) => clinic.social[k]);
  return (
    <div className="top" role="region" aria-label="Clinic contact information">
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 44 }}>
        <span>Consultations by appointment · Ambattur, Chennai</span>
        <span className="topr">
          <a href={clinic.phone.href} className="top-ic" aria-label={`Call ${clinic.phone.display}`} title={`Call ${clinic.phone.display}`}>
            <PhoneIcon size={15} />
            <span className="top-ic-t">{clinic.phone.display}</span>
          </a>
          <a href={clinic.whatsapp.href} className="top-ic" aria-label="WhatsApp" title="WhatsApp">
            <WhatsAppIcon size={15} />
          </a>
          {social.length > 0 && <span className="top-sep" aria-hidden="true" />}
          {social.map((k) => (
            <a key={k} href={clinic.social[k]} className="top-ic" target="_blank" rel="noopener noreferrer" aria-label={socialIcons[k].label} title={socialIcons[k].label}>
              {socialIcons[k].icon}
            </a>
          ))}
        </span>
      </div>
    </div>
  );
}
