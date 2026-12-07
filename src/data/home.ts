import { clinic } from "./site";

export type Category = {
  n: number;
  title: string;
  text: string;
  cta: string;
  link: string;
  bg: string;
  image: ImageRef;
  /** Extra text links shown under the main CTA (Body & Face Contouring is a label, not a hub). */
  subLinks?: { label: string; link: string }[];
};

export type ImageRef = { src: string; alt: string };

export type Concern = {
  title: string;
  text: string;
  cta: string;
  link: string;
  bg: string;
  /** Shown large in the panel and small in the concern's tab. */
  image: ImageRef;
};

export type TreatmentCategory = "Skin" | "Hair" | "Laser" | "Aesthetics";

export type Treatment = {
  cat: TreatmentCategory;
  title: string;
  text: string;
  link: string;
  bg: string;
  image: ImageRef;
};

export type Doctor = {
  name: string;
  initials: string;
  role: string;
  text: string;
  link: string;
  bg: string;
  /** Design mockup portrait — replace with the doctor's approved headshot before publishing. */
  image: ImageRef;
};

/**
 * Body & Face Contouring is a menu/card label, not a hub page (there is no /treatments/body-aesthetics/):
 * it groups three standalone pages under /treatments/.
 */
export const bodyFaceContouring = {
  label: "Body & Face Contouring",
  links: [
    { label: "Body Contouring", link: "/treatments/body-contouring/" },
    { label: "Lipolysis", link: "/treatments/lipolysis-treatment/" },
    { label: "Double Chin Reduction", link: "/treatments/double-chin-reduction/" },
  ],
} as const;

export const categories: Category[] = [
  { n: 1, title: "Skin & Dermatology", text: "From acne and acne scars to pigmentation, warts, skin tags and other skin concerns, explore dermatologist-assessed treatment options.", cta: "Explore Skin Treatments", link: "/treatments/skin/", bg: "#173532", image: { src: "/images/home/02-treatment-categories/skin-dermatology.webp", alt: "Dermatologist examining a patient's facial skin" } },
  { n: 2, title: "Hair & Scalp", text: "Explore treatment options for hair fall, thinning, scalp concerns and hair restoration, including hair boosters with mesotherapy and exosomes.", cta: "Explore Hair Treatments", link: "/treatments/hair/", bg: "#316863", image: { src: "/images/home/02-treatment-categories/hair-scalp.webp", alt: "Scalp examination with a magnifying light" } },
  { n: 3, title: "Laser & Energy-Based Treatments", text: "Learn about available laser and energy-based procedures, such as laser hair reduction, CO2 laser and RF microneedling (MNRF), for selected skin and aesthetic concerns.", cta: "Explore Laser Treatments", link: "/treatments/laser/", bg: "#3F7A73", image: { src: "/images/home/02-treatment-categories/laser-energy.webp", alt: "Laser device beside a treatment bed" } },
  { n: 4, title: "Skin Rejuvenation & Aesthetics", text: "Discover facials including the ZO medical-grade celebrity facial, peels, dermaplaning, skin boosters and injectables such as Botox, fillers and thread lifts, plus pre-bridal programmes.", cta: "Explore Skin Rejuvenation", link: "/treatments/skin-rejuvenation/", bg: "#24504B", image: { src: "/images/home/02-treatment-categories/skin-rejuvenation.webp", alt: "Doctor explaining a skincare product to a patient" } },
  {
    n: 5,
    title: bodyFaceContouring.label,
    text: "Understand non-surgical body contouring with cryolipolysis, radiofrequency and ultrasound cavitation, lipolysis injections and double chin reduction, and discuss suitability and realistic expectations during consultation.",
    cta: "Explore Body Contouring",
    link: bodyFaceContouring.links[0].link,
    bg: "#26524E",
    image: { src: "/images/home/02-treatment-categories/body-face-contouring.webp", alt: "Non-surgical body contouring device in a treatment room" },
    subLinks: bodyFaceContouring.links.slice(1),
  },
];

export const pillars = [
  { n: 1, image: { src: "/images/home/04-care-process/skin-analysis.webp", alt: "Skin analysis with a facial imaging device" }, title: "Clinical Assessment", text: "Your concerns are evaluated before treatment options are discussed." },
  { n: 2, image: { src: "/images/home/04-care-process/treatment-plan.webp", alt: "Serum applied with a dropper as part of a treatment plan" }, title: "Personalised Treatment Planning", text: "Recommendations are based on individual concerns and suitability." },
  { n: 3, image: { src: "/images/home/04-care-process/aftercare.webp", alt: "Applying moisturiser as part of a skincare routine" }, title: "Skin, Hair & Aesthetic Services", text: "Explore dermatology, hair, laser, injectable and body-contouring services through one clinic." },
  { n: 4, image: { src: "/images/home/04-care-process/consultation.webp", alt: "Doctor talking with a patient during a consultation" }, title: "Consultation-Focused Care", text: "Understand the procedure, expectations and aftercare before making a decision." },
];

export const concerns: Concern[] = [
  { title: "Acne & Acne Scars", text: "Explore options for active acne, post-acne marks and different types of acne scarring.", cta: "Explore Acne Care", link: "/treatments/skin/acne-treatment/", bg: "linear-gradient(160deg,#DCE9E6,#B9D3CD)", image: { src: "/images/home/03-concerns/acne.webp", alt: "Close-up of active acne on the cheek" } },
  { title: "Pigmentation & Uneven Skin Tone", text: "Understand possible causes of pigmentation and the treatment options that may be considered.", cta: "Explore Pigmentation Care", link: "/treatments/skin/pigmentation-treatment/", bg: "linear-gradient(160deg,#F1E4D4,#E2C3A3)", image: { src: "/images/home/03-concerns/pigmentation.webp", alt: "Close-up of pigmentation and uneven skin tone on the cheek" } },
  { title: "Hair Fall & Hair Thinning", text: "Learn about assessment-led options for hair loss, thinning and hair restoration, including hair boosters.", cta: "Explore Hair Treatments", link: "/treatments/hair/", bg: "linear-gradient(160deg,#B9D3CD,#5A8F87)", image: { src: "/images/home/03-concerns/hair-loss.webp", alt: "Woman checking thinning hair along her parting" } },
  { title: "Skin Ageing & Rejuvenation", text: "Explore skin boosters, anti-wrinkle injections, fillers, skin lifting and other options that may address individual skin rejuvenation concerns.", cta: "Explore Skin Rejuvenation", link: "/treatments/skin-rejuvenation/", bg: "linear-gradient(160deg,#EEF4F2,#D9B98A)", image: { src: "/images/home/02-treatment-categories/skin-rejuvenation.webp", alt: "Doctor explaining a skincare product to a patient" } },
  { title: "Laser & Skin Procedures", text: "Discover available laser and energy-based procedures and understand their suitability.", cta: "Explore Laser Treatments", link: "/treatments/laser/", bg: "linear-gradient(160deg,#D5E6E2,#8DB8B0)", image: { src: "/images/home/02-treatment-categories/laser-energy.webp", alt: "Laser device beside a treatment bed in a clinic room" } },
  { title: "Body Contouring", text: "Learn about non-surgical options for stubborn fat, including cryolipolysis, radiofrequency, ultrasound cavitation, lipolysis injections and double chin reduction, and why individual assessment matters.", cta: "Explore Body Contouring", link: "/treatments/body-contouring/", bg: "linear-gradient(160deg,#F1E4D4,#D2A98F)", image: { src: "/images/home/02-treatment-categories/body-face-contouring.webp", alt: "Non-surgical body contouring device in a treatment room" } },
];

export const whys: { n: number; title: string; text: string; image?: ImageRef }[] = [
  { n: 1, title: "An Assessment Before a Treatment Decision", text: "Every concern is different. A consultation helps establish what may be contributing to the concern and which options may be appropriate." },
  { n: 2, image: { src: "/images/home/05-why-virtue/evidence-based.webp", alt: "" }, title: "Treatment Options Explained Clearly", text: "Understand the procedure being considered, its purpose, possible limitations and the care involved." },
  { n: 3, image: { src: "/images/home/05-why-virtue/advanced-technology.webp", alt: "" }, title: "Options Across Skin, Hair & Aesthetics", text: "Explore different services for skin, hair, laser, injectable and body-contouring concerns in one clinic." },
  { n: 4, image: { src: "/images/home/05-why-virtue/personalized-care.webp", alt: "" }, title: "A Focus on Informed Decisions", text: "Get an opportunity to discuss suitability, expectations, risks and aftercare before deciding whether to proceed." },
];

/**
 * Doctors shown on the home page and in structured data.
 * Dr. Jaitilak M. A. is held back until the clinic confirms he is still at the clinic.
 * The portrait is a design mockup: replace it with Dr. Abinaya RM's approved headshot before publishing.
 */
export const doctors: Doctor[] = [
  { name: "Dr. Abinaya RM", initials: "AR", role: "Consultant Dermatologist", text: "Learn more about Dr. Abinaya RM, including verified medical qualifications, registration, clinical experience and areas of practice.", link: "/doctors/dr-abinaya-rm/", bg: "linear-gradient(160deg,#DCE9E6,#B9D3CD)", image: { src: "/doctor-mockups/01-left-teal-portrait.png", alt: "Portrait of Dr. Abinaya RM, Consultant Dermatologist" } },
];

/**
 * The six featured treatments. Seeds the `services` table on first run and is the fallback when the database is
 * unavailable; once the table exists, the home page list is managed in /admin/services.
 */
export const treatments: Treatment[] = [
  { cat: "Skin", title: "Acne Treatment", text: "Understand available options for managing active acne based on the type and severity of your concern.", link: "/treatments/skin/acne-treatment/", bg: "linear-gradient(160deg,#DCE9E6,#B9D3CD)", image: { src: "/treatment-thumbnails/01-skin-treatment.png", alt: "Healthy brown skin, softly lit" } },
  { cat: "Skin", title: "Pigmentation Treatment", text: "Explore assessment-led options for pigmentation, dark spots and uneven skin tone.", link: "/treatments/skin/pigmentation-treatment/", bg: "linear-gradient(160deg,#F1E4D4,#E2C3A3)", image: { src: "/treatment-thumbnails/02-pigmentation-treatment.png", alt: "Close-up of natural skin pigmentation" } },
  { cat: "Hair", title: "Hair Loss Treatment", text: "Learn about possible approaches to hair loss and thinning following an individual assessment.", link: "/treatments/hair/hair-loss-treatment/", bg: "linear-gradient(160deg,#B9D3CD,#5A8F87)", image: { src: "/treatment-thumbnails/03-hair-loss-treatment.png", alt: "Gentle scalp examination in a teal clinic" } },
  { cat: "Laser", title: "Laser Hair Reduction", text: "Understand the laser hair reduction process, suitability, treatment areas and what to discuss before starting.", link: "/treatments/laser/laser-hair-reduction/", bg: "linear-gradient(160deg,#D5E6E2,#8DB8B0)", image: { src: "/treatment-thumbnails/04-laser-hair-reduction.png", alt: "Calm laser hair reduction session" } },
  { cat: "Aesthetics", title: "Skin Boosters", text: "Learn how skin booster injections, including mesotherapy and exosome options, aim to improve skin hydration and quality, and who they may suit.", link: "/treatments/skin-rejuvenation/skin-boosters/", bg: "linear-gradient(160deg,#EEF4F2,#D9B98A)", image: { src: "/concerns/04-skin-ageing-and-rejuvenation.png", alt: "Mature skin with a natural, refreshed look" } },
  { cat: "Hair", title: "Hair Boosters", text: "Understand hair booster treatments, including mesotherapy and exosomes, and the type of hair thinning they may be considered for.", link: "/treatments/hair/hair-boosters/", bg: "linear-gradient(160deg,#F1E4D4,#D2A98F)", image: { src: "/hero/03-right-hair-portrait.png", alt: "Woman with flowing dark hair in elegant profile" } },
];

/** Small "more options" strip under the featured treatments; links resolve through the service index. */
export const treatmentOptions = [
  { title: "Chemical Peel Treatment", label: "Chemical Peels", image: { src: "/images/home/06-treatment-options/chemical-peel.webp", alt: "Chemical peel being brushed onto the face" } },
  { title: "Facial Treatments", label: "Facials", image: { src: "/images/home/06-treatment-options/hydrafacial.webp", alt: "Facial treatment with a handpiece" } },
  { title: "RF Microneedling (MNRF)", label: "RF Microneedling", image: { src: "/images/home/06-treatment-options/microneedling.webp", alt: "Microneedling handpiece on the skin" } },
  { title: "PRP Hair Treatment", label: "PRP Hair Treatment", image: { src: "/images/home/06-treatment-options/prp.webp", alt: "PRP injection into the scalp" } },
  { title: "Laser Hair Removal", label: "Laser Treatments", image: { src: "/images/home/06-treatment-options/laser.webp", alt: "Laser treatment with protective eyewear" } },
];

export const journeySteps = [
  { title: "Share Your Concern", icon: "/images/home/07-consultation-journey/book.webp", text: "Tell the clinic about the skin, hair or aesthetic concern you would like to discuss." },
  { title: "Attend a Consultation", icon: "/images/home/07-consultation-journey/consult.webp", text: "Meet the relevant clinical professional for an assessment and discussion of your concern." },
  { title: "Understand Your Options", icon: "/images/home/07-consultation-journey/treat.webp", text: "Discuss the available treatment approaches, suitability, expected outcomes, possible risks and limitations." },
  { title: "Decide on Your Next Step", icon: "/images/home/07-consultation-journey/maintain.webp", text: "Make an informed decision about whether to proceed and understand any preparation or follow-up requirements." },
];

/**
 * Patient stories stay unpublished until genuine, permissioned feedback is supplied.
 * Set to `true` only once approved stories exist — never with placeholder testimonials.
 */
export const PATIENT_STORIES_PUBLISHED = false;

/** Phase 2: suggested editorial topics, not published articles. All link to the /blogs/ placeholder for now. */
export const blogs = [
  { title: "Understanding Common Causes of Acne", tag: "Skin", image: { src: "/images/home/03-concerns/acne.webp", alt: "Close-up of active acne on the cheek" } },
  { title: "What Should You Know About Skin Pigmentation?", tag: "Skin", image: { src: "/images/home/03-concerns/pigmentation.webp", alt: "Close-up of skin pigmentation on the cheek" } },
  { title: "Hair Fall and Hair Thinning: When Should You Seek Advice?", tag: "Hair", image: { src: "/images/home/03-concerns/hair-loss.webp", alt: "Woman checking thinning hair along her parting" } },
  { title: "What to Know Before Considering Laser Hair Reduction", tag: "Laser", image: { src: "/images/home/02-treatment-categories/laser-energy.webp", alt: "Laser device beside a treatment bed" } },
];

export const faqs = [
  { q: "Where is Virtue Aesthetic Clinic located?", a: "Virtue Aesthetic Clinic is located in Ambattur, Chennai. Please visit the Contact page for the clinic's address and directions." },
  { q: "How can I book a consultation?", a: "You can contact the clinic by phone or WhatsApp, or use the consultation enquiry form on this website to request an appointment." },
  { q: "Do I need a consultation before choosing a treatment?", a: "A consultation is recommended to understand your concern and assess whether a particular treatment may be suitable for you." },
  { q: "Are the same treatments suitable for everyone?", a: "No. Treatment suitability depends on individual factors, the nature of the concern and clinical assessment. The appropriate professional can explain the available options." },
  { q: "How do I know which treatment is right for my concern?", a: "Start with a consultation. The clinical team can assess your concern and explain which options may be appropriate." },
  { q: "Can I enquire about treatment costs before visiting?", a: "You can contact the clinic to ask about consultation and treatment costs. The final recommendation and cost may depend on the treatment considered and individual requirements." },
  { q: "How can I find the clinic?", a: "Visit the Contact page for the clinic address, contact details and directions." },
];

/** Section photographs for the home page (public/images/home). */
export const homeImages = {
  heroLeft: { src: "/images/home/01-hero/skin-profile.webp", alt: "South Indian woman with healthy skin against a teal backdrop" },
  hero: { src: "/images/home/01-hero/consultation.webp", alt: "Dermatologist discussing a patient's skin concern during a consultation at Virtue Aesthetic Clinic, Ambattur" },
  heroRight: { src: "/images/home/01-hero/clinic-interior.webp", alt: "Virtue Aesthetic Clinic reception and waiting area in Ambattur, Chennai" },
  why: { src: "/images/home/02-treatment-categories/dermatology-consultation.webp", alt: "Dermatologist reviewing assessment notes with a patient" },
  faq: { src: "/images/home/09-faq/faq-visual.webp", alt: "" },
  cta: { src: "/images/home/10-cta/skin-profile.webp", alt: "" },
  testimonial: { src: "/images/home/08-patient-experience/illustrative-portrait.webp", alt: "Illustrative portrait of a smiling patient" },
} satisfies Record<string, ImageRef>;

/** Google Maps links — configured in `src/data/site.ts`. */
export const clinicMap = clinic.map;

/** Hero images for treatment pages that are not built yet. */
export const treatmentPageHeroes = {
  antiAgeing: { src: "/additional-treatments/anti-ageing-treatment.png", alt: "Natural skin radiance in champagne light" },
  prp: { src: "/additional-treatments/prp-treatment.png", alt: "Capped sample tubes on a teal tray" },
} satisfies Record<string, ImageRef>;

export const contactDetails: { label: string; value: string; href?: string; wide?: boolean }[] = [
  { label: "Phone", value: clinic.phone.display, href: clinic.phone.href, wide: true },
  { label: "Email", value: clinic.emailContact.display, href: clinic.emailContact.href, wide: true },
  { label: "Opening hours", value: clinic.hours, wide: true },
  { label: "Address", value: clinic.address, wide: true },
];

export const quickLinks = [
  { label: "Home", link: "/" },
  { label: "About Us", link: "/about-us/" },
  { label: "Our Doctors", link: "/doctors/" },
  { label: "Patient Stories", link: "/patient-stories/" },
  { label: "FAQs", link: "/faqs/" },
  { label: "Blogs", link: "/blogs/" },
  { label: "Contact", link: "/contact" },
];
