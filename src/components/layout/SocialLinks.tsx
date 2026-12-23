import type { clinic } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/Icons";

type Props = Pick<typeof clinic, "social" | "whatsapp"> & {
  /** "top": small outlined icons in the top strip; "footer": larger, and the footer's link motion (motion.css) applies. */
  placement: "top" | "footer";
};

const base =
  "inline-grid place-items-center rounded-full border border-[#ffffff30] text-mint no-underline hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const sized = {
  top: "size-9 transition-[background,color] duration-200 max-[760px]:size-10",
  footer: "size-11",
};

export default function SocialLinks({ social, whatsapp, placement }: Props) {
  const links = [
    { label: "WhatsApp", href: whatsapp.href, Icon: WhatsAppIcon },
    { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: social.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: social.youtube, Icon: YoutubeIcon },
  ];

  return (
    <span className="clinic-social inline-flex items-center gap-1.5">
      {links.map(({ label, href, Icon }) => href && (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={`${base} ${sized[placement]}`}>
          <Icon size={Icon === WhatsAppIcon ? 21 : 18} />
        </a>
      ))}
    </span>
  );
}
