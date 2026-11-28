import { BODY_CONTOURING_PATH, hairHub, laserHub, rejuvenationHub, skinHub } from "./hubs";
import type { HubContent, Img } from "./hubs/types";

export type HubCategoryCard = {
  hub: HubContent;
  text: string;
  includes: string[];
  cta: string;
  image: Img;
  tint: string;
};

export const hubCategories: HubCategoryCard[] = [
  {
    hub: skinHub,
    text: "Medical and cosmetic care for acne, scars, pigmentation, melasma, eczema, psoriasis, vitiligo, warts, tanning and stretch marks.",
    includes: ["Acne Treatment", "Pigmentation Treatment", "Eczema Treatment"],
    cta: "Explore Skin Treatments",
    image: { src: "/images/treatments_hub/skin-dermatology.jpg", alt: "Dermatologist consulting a patient" },
    tint: "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  },
  {
    hub: hairHub,
    text: "Assessment and treatment for hair fall, thinning and hair restoration, from PRP and mesotherapy to hair transplant and scalp micropigmentation.",
    includes: ["Hair Fall & Hair Loss Treatment", "PRP Hair Treatment", "Hair Transplant"],
    cta: "Explore Hair Treatments",
    image: { src: "/images/treatments_hub/hair-scalp.jpg", alt: "Hair and scalp assessment at the clinic" },
    tint: "linear-gradient(160deg,#F1E4D4,#D2A98F)",
  },
  {
    hub: laserHub,
    text: "Laser, radiofrequency and ultrasound procedures for hair reduction, scars, pigmentation, tattoos and skin tightening.",
    includes: ["Laser Hair Removal", "CO2 Laser Treatment", "HIFU Treatment"],
    cta: "Explore Laser Treatments",
    image: { src: "/images/treatments_hub/laser-energy.jpg", alt: "The clinic's laser equipment" },
    tint: "linear-gradient(160deg,#3F7A73,#173532)",
  },
  {
    hub: rejuvenationHub,
    text: "Peels, facials, PRP facials and other options for dull, ageing or congested skin, plus brow, lash and lip enhancement.",
    includes: ["Chemical Peel Treatment", "Anti-Aging Treatments", "Skin Tightening Treatment"],
    cta: "Explore Skin Rejuvenation",
    image: { src: "/images/treatments_hub/skin-rejuvenation.jpg", alt: "Skin rejuvenation consultation" },
    tint: "linear-gradient(160deg,#D5E6E2,#8DB8B0)",
  },
];

export const bodyContouringCard = {
  title: "Body Contouring",
  href: BODY_CONTOURING_PATH,
  text: "Body contouring for selected areas of the body, offered as a standalone service. It is not a weight-loss treatment. [Confirm the technology used.]",
  cta: "Explore Body Contouring",
  image: { src: "/images/treatments_hub/body-contouring.png", alt: "Body contouring consultation at Virtue Aesthetic Clinic" },
};

export const totalServices = hubCategories.reduce((n, c) => n + c.hub.services.items.length, 0);

/** Concern → first page to read → related options a doctor may discuss. */
export const concernRows: { concern: string; start: string; related: string[] }[] = [
  { concern: "Pimples and breakouts", start: "Acne Treatment", related: ["Chemical Peel Treatment", "Skin Exfoliation & Extraction"] },
  { concern: "Acne scars", start: "Acne Scar Treatment", related: ["CO2 Laser Treatment", "RF Microneedling", "MNRF Treatment"] },
  { concern: "Scars from injury or surgery", start: "Scar Revision", related: ["CO2 Laser Treatment"] },
  { concern: "Dark spots and uneven tone", start: "Pigmentation Treatment", related: ["Melasma Treatment", "Pico Laser Treatment", "Chemical Peel Treatment"] },
  { concern: "Oily skin and enlarged pores", start: "Carbon Laser Treatment", related: ["Chemical Peel Treatment", "Skin Exfoliation & Extraction"] },
  { concern: "Sun tan", start: "Tan Removal", related: ["Chemical Peel Treatment"] },
  { concern: "Itchy, dry or scaly skin", start: "Eczema Treatment", related: ["Psoriasis Treatment"] },
  { concern: "White patches on the skin", start: "Vitiligo Treatment", related: [] },
  { concern: "Warts or skin growths", start: "Wart Removal", related: [] },
  { concern: "Stretch marks", start: "Stretch Mark Treatment", related: [] },
  { concern: "Hair fall or thinning", start: "Hair Fall & Hair Loss Treatment", related: ["PRP Hair Treatment", "Hair Mesotherapy"] },
  { concern: "Bald patches or a receding hairline", start: "Hair Transplant", related: ["Scalp Micropigmentation"] },
  { concern: "Unwanted body or facial hair", start: "Laser Hair Removal", related: [] },
  { concern: "A tattoo you want removed", start: "Laser Tattoo Removal", related: ["Pico Laser Treatment"] },
  { concern: "Fine lines and dull skin", start: "Anti-Aging Treatments", related: ["PRP Facial Treatment", "Facial Mesotherapy", "Facial Treatments"] },
  { concern: "Loose or sagging skin", start: "Skin Tightening Treatment", related: ["HIFU Treatment", "RF Skin Tightening"] },
  { concern: "Brows, lashes or lip colour", start: "Brow Enhancement", related: ["Lash Enhancement", "Lip Pigmentation Treatment"] },
  { concern: "Body shape in specific areas", start: "Body Contouring", related: [] },
];

export const treatmentsHubFaqs = [
  {
    q: "Why does the same concern appear in more than one category?",
    a: "Some concerns can be treated in different ways. Acne scars, for example, are covered under Skin & Dermatology, while CO2 laser and RF microneedling, which may be used for them, are under Laser & Energy-Based Treatments. The scar type decides which approach fits.",
  },
  {
    q: "What is the difference between laser and other energy-based treatments?",
    a: "Lasers use focused light. Other energy-based devices use different energy, such as radiofrequency (RF) or high-intensity focused ultrasound (HIFU), to heat targeted layers of the skin. Each suits different concerns and skin types.",
  },
  {
    q: "Can different treatments be combined?",
    a: "Sometimes. A plan may combine prescription treatment with an in-clinic procedure, or space out two procedures. Whether combining is safe depends on your skin, the concern and the recovery time each treatment needs.",
  },
  {
    q: "What affects the cost of a treatment?",
    a: "The main factors are the type of treatment, the size of the area treated, the number of sessions and any medicines or aftercare products needed. A cost estimate is given after your consultation.",
  },
];
