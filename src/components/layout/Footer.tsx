import SocialLinks from "./SocialLinks";
import { publicClinic } from "@/lib/settings";
import Image from "next/image";
import Link from "next/link";
import { bodyFaceContouring, categories, quickLinks } from "@/data/home";

import EmailText from "@/components/ui/EmailText";
import SmartLink from "@/components/ui/SmartLink";

// Static on purpose: `new Date()` in a prerendered Server Component breaks Cache Components.
const COPYRIGHT_YEAR = 2026;

const heading = "pb-1.5 font-body text-[12.5px] font-semibold tracking-[.14em] text-gold uppercase";
const column = "flex flex-col gap-3";
const info = "text-[14px] text-mist";
/* `foot` stays on <footer> as the hook for the contact page bottom-padding rule in globals.css. */
/** Footer links; the hover underline and nudge (`.foot-g a`) live in styles/motion.css. */
const link = "text-[14px] text-mist no-underline hover:text-white max-[960px]:inline-flex max-[960px]:min-h-11 max-[960px]:items-center";

export default async function Footer() {
  const clinic = await publicClinic();
  return (
    <footer className="foot relative isolate overflow-hidden bg-ink-deep pt-20 pb-8 text-white max-[960px]:pb-[110px]!">
      <span className="foot-line" aria-hidden="true" />
      <div className="cv-glow" aria-hidden="true" style={{ width: 620, height: 620, left: -220, bottom: -360, opacity: 0.22, zIndex: -1 }} />
      <div className="wrap flex flex-col gap-14">
        <div className="foot-g grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-10 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div className="flex flex-col gap-3.5">
            <Image
              src="/images/brand/logo-light.png"
              alt="Virtue Aesthetic Clinic"
              className="foot-logo"
              width={104}
              height={60}
              style={{ height: 60, width: "auto", alignSelf: "flex-start" }}
            />
            <span className="text-[15px] font-semibold">Virtue Aesthetic Clinic</span>
            <p className="max-w-[300px] text-[15px] leading-[1.7] text-mist">
              Skin, hair and aesthetic consultation services in Ambattur, Chennai.
            </p>
            <SocialLinks social={clinic.social} whatsapp={clinic.whatsapp} placement="footer" />
          </div>

          <div className={column}>
            <h2 className={heading}>Quick Links</h2>
            {quickLinks.map((q) => (
              <SmartLink key={q.label} href={q.link} className={link}>
                {q.label}
              </SmartLink>
            ))}
          </div>

          <div className={column}>
            <h2 className={heading}>Treatments</h2>
            {categories
              .filter((c) => !c.subLinks)
              .map((c) => (
                <Link key={c.title} href={c.link} className={link}>
                  {c.title}
                </Link>
              ))}
            {/* Body & Face Contouring is a label (no hub page) grouping three standalone pages */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] text-white">{bodyFaceContouring.label}</span>
              {bodyFaceContouring.links.map((l) => (
                <Link key={l.label} href={l.link} className={`${link} border-l border-[rgba(255,255,255,.18)] pl-3`}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <address className={`${column} not-italic`}>
            <h2 className={heading}>Contact</h2>
            <span className={info}>{clinic.address}</span>
            {clinic.phone.href ? <a href={clinic.phone.href} className={link}>{clinic.phone.display}</a> : <span className={info}>{clinic.phone.display}</span>}
            <a href={clinic.emailContact.href} className={`${link} max-[960px]:flex-wrap`}>
              <EmailText value={clinic.emailContact.display} />
            </a>
            <span className={info}>{clinic.hours}</span>
          </address>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-[rgba(255,255,255,.12)] pt-7 text-[13px] text-mist">
          <span>
            © {COPYRIGHT_YEAR} Virtue Aesthetic Clinic. All rights reserved. ·{" "}
            <Link href="/privacy-policy" className="text-mist underline-offset-[3px] hover:text-white max-[960px]:inline-flex max-[960px]:min-h-11 max-[960px]:items-center">Privacy Policy</Link>
          </span>
          <span className="foot-credit text-[13px] text-mist">
            Designed &amp; developed by{" "}
            <a href="https://www.virginiabusinesssolutions.in/" target="_blank" rel="noopener" data-track="footer_credit_click" className="no-underline max-[960px]:inline-flex max-[960px]:min-h-11 max-[960px]:items-center">
              VBS
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
