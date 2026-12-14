import { bodyFaceContouring, PATIENT_STORIES_PUBLISHED } from "./home";
import { hairHub, laserHub, rejuvenationHub, skinHub } from "./hubs";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Our Doctors", href: "/#doctors" },
  ...(PATIENT_STORIES_PUBLISHED ? [{ label: "Patient Stories", href: "/#stories" }] : []),
  { label: "Contact", href: "/contact" },
];

export type MegaCategory = {
  title: string;
  description: string;
  serviceCount: number;
  href: string;
};

/** The four treatment categories shown in the mega menu (Body & Face Contouring is a separate label, not a fifth category). */
export const megaCategories: MegaCategory[] = [
  {
    title: "Skin & Dermatology",
    description: "Acne, pigmentation, scars, eczema, psoriasis and more",
    serviceCount: skinHub.services.items.length,
    href: "/treatments/skin",
  },
  {
    title: "Hair & Scalp",
    description: "Hair loss, hair boosters, PRP and hair transplant",
    serviceCount: hairHub.services.items.length,
    href: "/treatments/hair",
  },
  {
    title: "Laser & Energy-Based Treatments",
    description: "Laser hair reduction, CO2, PICO, HIFU and more",
    serviceCount: laserHub.services.items.length,
    href: "/treatments/laser",
  },
  {
    title: "Skin Rejuvenation & Aesthetics",
    description: "Facials, peels, skin boosters, injectables and more",
    serviceCount: rejuvenationHub.services.items.length,
    href: "/treatments/skin-rejuvenation",
  },
];

export const treatmentsHub: NavItem = { label: "View All Treatments", href: "/treatments" };
/** "Body & Face Contouring": a label with three standalone pages (no hub page). */
export const bodyContouringGroup: { label: string; links: NavItem[] } = {
  label: bodyFaceContouring.label,
  links: bodyFaceContouring.links.map((l) => ({ label: l.label, href: l.link })),
};
