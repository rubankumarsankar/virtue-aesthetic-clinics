import { bodyFaceContouring } from "./home";
import { hairHub, laserHub, rejuvenationHub, skinHub } from "./hubs";
import type { HubContent, Img } from "./hubs/types";

export const treatmentsOverviewImage: Img = {
  src: "/images/treatments/overview.webp",
  alt: "Clinician discussing skin, hair and aesthetic treatment options with a patient",
};

/**
 * Treatments hub (/treatments) — content per the 03-Dec-2026 brief.
 * Treatment names are resolved to URLs with `treatmentUrls` (brief, section 8). The page only renders a link when
 * that page exists (see `resolveTreatmentHrefs` in the page), so names light up automatically as pages are built.
 */

/** Brief section 8: link text → destination. IV Glutathione is deliberately absent until medically approved. */
export const treatmentUrls: Record<string, string> = {
  // Skin & Dermatology
  "Acne Treatment": "/treatments/skin/acne-treatment",
  "Acne Scar Treatment": "/treatments/skin/acne-scar-treatment",
  "Pigmentation Treatment": "/treatments/skin/pigmentation-treatment",
  "Melasma Treatment": "/treatments/skin/melasma-treatment",
  "Eczema Treatment": "/treatments/skin/eczema-treatment",
  "Psoriasis Treatment": "/treatments/skin/psoriasis-treatment",
  "Vitiligo Treatment": "/treatments/skin/vitiligo-treatment",
  "Scar Revision": "/treatments/skin/scar-revision",
  "Wart & Skin Tag Removal": "/treatments/skin/wart-skin-tag-removal",
  "Tan Removal": "/treatments/skin/tan-removal",
  "Stretch Mark Treatment": "/treatments/skin/stretch-mark-treatment",
  // Hair & Scalp
  "Hair Fall & Hair Loss Treatment": "/treatments/hair/hair-loss-treatment",
  "Hair Transplant": "/treatments/hair/hair-transplant",
  "PRP Hair Treatment": "/treatments/hair/prp-hair-treatment",
  "Scalp Micropigmentation": "/treatments/hair/scalp-micropigmentation",
  "Hair Boosters": "/treatments/hair/hair-boosters",
  "Hair Boosters (Mesotherapy & Exosomes)": "/treatments/hair/hair-boosters",
  // Laser & Energy-Based
  "Laser Hair Removal": "/treatments/laser/laser-hair-reduction",
  "CO2 Laser Treatment": "/treatments/laser/co2-laser-treatment",
  "Pico Laser Treatment": "/treatments/laser/pico-laser-treatment",
  "Carbon Laser Treatment": "/treatments/laser/carbon-laser-treatment",
  "Laser Tattoo Removal": "/treatments/laser/laser-tattoo-removal",
  "HIFU Treatment": "/treatments/laser/hifu-treatment",
  "RF Skin Tightening": "/treatments/laser/radiofrequency-skin-treatment",
  "RF Microneedling (MNRF)": "/treatments/laser/rf-microneedling",
  // Skin Rejuvenation & Aesthetics
  "Chemical Peel Treatment": "/treatments/skin-rejuvenation/chemical-peel-treatment",
  "Facial Treatments": "/treatments/skin-rejuvenation/facial-treatments",
  Dermaplaning: "/treatments/skin-rejuvenation/dermaplaning",
  "PRP Facial Treatment": "/treatments/skin-rejuvenation/prp-facial",
  "Celebrity Facial (ZO Medical-Grade)": "/treatments/skin-rejuvenation/celebrity-facial",
  "Skin Boosters": "/treatments/skin-rejuvenation/skin-boosters",
  "Botox (Anti-Wrinkle Injections)": "/treatments/skin-rejuvenation/botox-treatment",
  "Dermal Fillers": "/treatments/skin-rejuvenation/dermal-fillers",
  "Thread Lift": "/treatments/skin-rejuvenation/thread-lift",
  "Anti-Aging Treatments": "/treatments/skin-rejuvenation/anti-aging-treatments",
  "Skin Tightening & Lifting": "/treatments/skin-rejuvenation/skin-tightening-lifting",
  "Brow Enhancement": "/treatments/skin-rejuvenation/brow-enhancement",
  "Lash Enhancement": "/treatments/skin-rejuvenation/lash-enhancement",
  "Lip Pigmentation Treatment": "/treatments/skin-rejuvenation/lip-pigmentation",
  "Pre-Bridal & Pre-Wedding Treatment": "/treatments/skin-rejuvenation/pre-bridal-treatment",
  "Celebrity Age Reversal": "/treatments/skin-rejuvenation/celebrity-age-reversal",
  // Body & Face Contouring (standalone pages, no hub)
  "Body Contouring": "/treatments/body-contouring",
  "Lipolysis Treatment": "/treatments/lipolysis-treatment",
  "Double Chin Reduction": "/treatments/double-chin-reduction",
};

/**
 * Interim targets while a renamed service still lives at its earlier URL. Used only when the brief's URL is not
 * built yet; delete an entry once the hub data moves the service to its new slug.
 */
export const interimTreatmentUrls: Record<string, string> = {
  "Wart & Skin Tag Removal": "/treatments/skin/wart-removal",
  "Skin Tightening & Lifting": "/treatments/skin-rejuvenation/skin-tightening",
};

export type HubCategoryCard = {
  hub: HubContent;
  text: string;
  /** Number of services listed on the hub page (derived, so it never drifts from the list). */
  readonly serviceCount: number;
  includes: string[];
  cta: string;
  image: Img;
  tint: string;
};

export const hubCategories: HubCategoryCard[] = [
  {
    hub: skinHub,
    text: "Medical and cosmetic care for acne, scars, pigmentation, melasma, eczema, psoriasis, vitiligo, warts, skin tags, tanning and stretch marks.",
    get serviceCount() { return this.hub.services.items.length; },
    includes: ["Acne Treatment", "Pigmentation Treatment", "Eczema Treatment"],
    cta: "Explore Skin Treatments",
    image: { src: "/images/treatments/skin.webp", alt: "Clinician using a dermatoscope during a skin assessment" },
    tint: "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  },
  {
    hub: hairHub,
    text: "Assessment and treatment for hair fall, thinning and hair restoration, from PRP and hair boosters (mesotherapy and exosomes) to hair transplant and scalp micropigmentation.",
    get serviceCount() { return this.hub.services.items.length; },
    includes: ["Hair Fall & Hair Loss Treatment", "Hair Boosters", "Hair Transplant"],
    cta: "Explore Hair Treatments",
    image: { src: "/images/treatments/hair.webp", alt: "Clinician examining hair density during a scalp assessment" },
    tint: "linear-gradient(160deg,#F1E4D4,#D2A98F)",
  },
  {
    hub: laserHub,
    text: "Laser, radiofrequency and ultrasound procedures for hair reduction, acne scars (including RF microneedling, also called MNRF), pigmentation, tattoos and skin tightening.",
    get serviceCount() { return this.hub.services.items.length; },
    includes: ["Laser Hair Removal", "CO2 Laser Treatment", "HIFU Treatment"],
    cta: "Explore Laser Treatments",
    image: { src: "/images/treatments/laser.webp", alt: "Laser treatment equipment beside a clinic treatment bed" },
    tint: "linear-gradient(160deg,#3F7A73,#173532)",
  },
  {
    hub: rejuvenationHub,
    text: "Facials including the ZO medical-grade celebrity facial, peels, dermaplaning, injectables (Botox, dermal fillers, thread lift and skin boosters), skin tightening and lifting, brow, lash and lip enhancement, and pre-bridal and age reversal programmes.",
    get serviceCount() { return this.hub.services.items.length; },
    includes: ["Skin Boosters", "Botox (Anti-Wrinkle Injections)", "Celebrity Facial (ZO Medical-Grade)"],
    cta: "Explore Skin Rejuvenation",
    image: { src: "/images/treatments/rejuvenation.webp", alt: "Clinician brushing on a facial product during skin rejuvenation care" },
    tint: "linear-gradient(160deg,#D5E6E2,#8DB8B0)",
  },
];

/** Body & Face Contouring: a label grouping three standalone pages — not a fifth category, no hub page. */
export const bodyContouringCard = {
  title: bodyFaceContouring.label,
  href: "/treatments/body-contouring",
  text: "Non-surgical contouring for selected areas of the body and face, using cryolipolysis, radiofrequency and ultrasound cavitation, plus lipolysis injections and double chin reduction. These are not weight-loss treatments.",
  includes: ["Body Contouring", "Lipolysis Treatment", "Double Chin Reduction"],
  /** One-line summary per service, shown on the Treatments hub cards. */
  summaries: {
    "Body Contouring": "Non-surgical contouring for selected areas of the body, using cryolipolysis, radiofrequency and ultrasound cavitation.",
    "Lipolysis Treatment": "Lipolysis injections that may be considered for stubborn fat in specific areas, after assessment.",
    "Double Chin Reduction": "Non-surgical options for a double chin, discussed with you after assessment.",
  } as Record<string, string>,
  cta: "Explore Body Contouring",
  image: { src: "/images/treatments/body.webp", alt: "Non-surgical body contouring applicator beside a treatment bed" },
};

export const totalServices = hubCategories.reduce((n, c) => n + c.serviceCount, 0);

/** Brief section 5: concern → first page to read → related options a doctor may discuss. */
export const concernRows: { concern: string; start: string; related: string[] }[] = [
  { concern: "Pimples and breakouts", start: "Acne Treatment", related: ["Chemical Peel Treatment", "Facial Treatments"] },
  { concern: "Acne scars", start: "Acne Scar Treatment", related: ["CO2 Laser Treatment", "RF Microneedling (MNRF)"] },
  { concern: "Scars from injury or surgery", start: "Scar Revision", related: ["CO2 Laser Treatment"] },
  { concern: "Dark spots and uneven tone", start: "Pigmentation Treatment", related: ["Melasma Treatment", "Pico Laser Treatment", "Chemical Peel Treatment"] },
  { concern: "Oily skin and enlarged pores", start: "Carbon Laser Treatment", related: ["Chemical Peel Treatment", "Facial Treatments"] },
  { concern: "Sun tan", start: "Tan Removal", related: ["Chemical Peel Treatment"] },
  { concern: "Itchy, dry or scaly skin", start: "Eczema Treatment", related: ["Psoriasis Treatment"] },
  { concern: "White patches on the skin", start: "Vitiligo Treatment", related: [] },
  { concern: "Warts, skin tags or skin growths", start: "Wart & Skin Tag Removal", related: [] },
  { concern: "Stretch marks", start: "Stretch Mark Treatment", related: [] },
  { concern: "Hair fall or thinning", start: "Hair Fall & Hair Loss Treatment", related: ["Hair Boosters", "PRP Hair Treatment"] },
  { concern: "Bald patches or a receding hairline", start: "Hair Transplant", related: ["Scalp Micropigmentation"] },
  { concern: "Unwanted body or facial hair", start: "Laser Hair Removal", related: [] },
  { concern: "A tattoo you want removed", start: "Laser Tattoo Removal", related: ["Pico Laser Treatment"] },
  { concern: "Fine lines and wrinkles", start: "Anti-Aging Treatments", related: ["Botox (Anti-Wrinkle Injections)", "Skin Boosters", "Celebrity Age Reversal"] },
  { concern: "Dull, tired or rough skin", start: "Facial Treatments", related: ["Celebrity Facial (ZO Medical-Grade)", "Dermaplaning", "PRP Facial Treatment"] },
  { concern: "Lost volume, thin lips or hollow under-eyes", start: "Dermal Fillers", related: ["Skin Boosters"] },
  { concern: "Loose or sagging skin", start: "Skin Tightening & Lifting", related: ["HIFU Treatment", "RF Skin Tightening", "Thread Lift"] },
  { concern: "Brows, lashes or lip colour", start: "Brow Enhancement", related: ["Lash Enhancement", "Lip Pigmentation Treatment"] },
  { concern: "Preparing for a wedding", start: "Pre-Bridal & Pre-Wedding Treatment", related: ["Celebrity Facial (ZO Medical-Grade)", "Skin Boosters"] },
  { concern: "Stubborn fat in specific body areas", start: "Body Contouring", related: ["Lipolysis Treatment"] },
  { concern: "Double chin", start: "Double Chin Reduction", related: ["Lipolysis Treatment"] },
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
