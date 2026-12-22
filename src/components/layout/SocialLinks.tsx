import type { clinic } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icons";

export default function SocialLinks({ social, whatsapp }: Pick<typeof clinic, "social" | "whatsapp">) {
  const links = [
    { label: "WhatsApp", href: whatsapp.href, Icon: WhatsAppIcon },
    { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: social.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: social.youtube, Icon: YoutubeIcon },
  ];

  return (
    <span className="clinic-social">
      {links.map(({ label, href, Icon }) => href && (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <Icon size={Icon === WhatsAppIcon ? 21 : 18} />
        </a>
      ))}
    </span>
  );
}
