/**
 * Doctor profile: /doctors/dr-akshayaa-jc (design: DrAkshayaa, 16 Dec 2026).
 * Held back (noindex, out of the sitemap, not linked from treatment pages) until Dr. Akshayaa JC approves the text.
 * No testimonials, patient photos, before-and-after images, success rates or patient numbers (NMC Guidelines).
 * Her degree is BDS: never mark her up as a Physician or a dermatologist.
 */
export const DR_AKSHAYAA_PATH = "/doctors/dr-akshayaa-jc";
export const DR_AKSHAYAA_APPROVED = false;
/** Set to `/images/brand/doctors/dr-akshayaa-jc.webp` after the approved portrait is supplied. */
export const DR_AKSHAYAA_PORTRAIT: string | undefined = undefined;

/** A treatment she provides: service title (linked when it has a page), plus an optional note after it. */
type Treatment = [title: string, note?: string];

export const drAkshayaa = {
  name: "Dr. Akshayaa JC",
  portrait: DR_AKSHAYAA_PORTRAIT,
  meta: {
    title: "Dr. Akshayaa JC | Aesthetic Doctor in Ambattur",
    description: "Dr. Akshayaa JC (BDS) at Virtue Aesthetic Clinic, Ambattur: training in clinical cosmetology and facial aesthetics, how she plans treatment and the treatments she provides.",
  },
  jobTitle: "Aesthetic Doctor and Clinical Trainer",
  title: "Aesthetic Doctor and Clinical Trainer [confirm title: treatment pages say \"Clinical Cosmetologist\"]",
  summary: "BDS, with certified training in clinical cosmetology and facial aesthetics. Practising cosmetology since 2020 and at Virtue since September 2026.",
  badges: ["BDS", "Certificate in Clinical Cosmetology (NCVTE India)", "Board certified in Facial Aesthetics (IEBDAC)", "Practising since 2020"],
  languages: ["Tamil", "English", "Telugu"],
  hours: "10:30 am – 7 pm [confirm days]",
  alumniOf: "Asan Memorial Dental College & Hospital",
  quote: "\u201cHelping people address a cosmetic concern, and seeing their confidence grow, is why I chose cosmetology.\u201d",
  approach: [
    { title: "A full assessment first", text: "Every plan starts with your history and an examination, followed by a skin test or trichoscopy where needed, a diagnosis, and then a treatment plan." },
    { title: "Care planned for Indian skin", text: "Peel strength and laser settings are chosen with brown skin in mind, with a close eye on the risk of post-inflammatory pigmentation, and sun protection is part of every plan." },
    { title: "When she refers you to the dermatologist", text: "Nodular or cystic acne, scalp conditions such as tinea or psoriasis, skin irritation, redness or itching, lichenoid pigmentation, viral warts and suspicious moles are seen by the dermatologist, Dr. Abinaya RM, first." },
    { title: "Aftercare she gives most often", text: "Strict sun protection, protecting the skin barrier, avoiding active ingredients unless advised, and keeping to review visits or online check-ins." },
  ],
  performs: [
    { group: "Skin & Dermatology", items: [["Acne Treatment"], ["Acne Scar Treatment"], ["Pigmentation Treatment"], ["Melasma Treatment"], ["Scar Revision"], ["Wart & Skin Tag Removal"], ["Tan Removal"], ["Stretch Mark Treatment"]] as Treatment[] },
    { group: "Hair & Scalp", items: [["Hair Fall & Hair Loss Treatment"], ["PRP Hair Treatment"], ["Hair Boosters (Mesotherapy & Exosomes)"]] as Treatment[] },
    { group: "Laser & Energy-Based", items: [["Laser Hair Removal"], ["CO2 Laser Treatment"], ["Pico Laser Treatment"], ["Carbon Laser Treatment"], ["Laser Tattoo Removal"], ["HIFU Treatment"], ["RF Skin Tightening"], ["RF Microneedling (MNRF)"]] as Treatment[] },
    {
      group: "Skin Rejuvenation & Aesthetics",
      items: [
        ["Chemical Peel Treatment"], ["PRP Facial Treatment"], ["Botox (Anti-Wrinkle Injections)"], ["Dermal Fillers"], ["Thread Lift"], ["Skin Boosters"],
        ["Anti-Aging Treatments"], ["Skin Tightening & Lifting"], ["Lip Pigmentation Treatment"], ["IV Glutathione"], ["Pre-Bridal & Pre-Wedding Treatment"], ["Celebrity Age Reversal"],
      ] as Treatment[],
    },
  ],
  plans: [
    ["Hair Transplant"], ["Scalp Micropigmentation"], ["Facial Treatments"], ["Celebrity Facial (ZO Medical-Grade)"], ["Dermaplaning"],
    ["Brow Enhancement", "(sometimes)"], ["Body Contouring"], ["Double Chin Reduction"], ["Lipolysis Treatment", "(supervises)"],
  ] as Treatment[],
  credentials: [
    ["Primary degree", "BDS, Asan Memorial Dental College & Hospital [confirm university and year]"],
    ["Registration", "Registration no. 25513 [confirm council name and year]"],
    ["Cosmetology", "Certificate in Clinical Cosmetology, NCVTE India"],
    ["Facial aesthetics", "Board certified in Facial Aesthetics, IEBDAC (International Education Board, Department of Aesthetics and Cosmetology)"],
    ["Further training", "Master course in micropigmentation and semi-permanent make-up, Aesthetics Accreditation International (AZ, USA)"],
    ["Experience", "Cosmetologist and clinical trainer at VCare; clinical cosmetology consultant at Selftune, S S Esthetics and AHAM Aesthetics [confirm cities and years]"],
    ["At Virtue since", "September 2026"],
    ["Languages", "Tamil, English, Telugu"],
    ["Online consultations", "Not offered yet"],
  ],
  cta: {
    title: "Book a Consultation with Dr. Akshayaa JC",
    text: "Please bring your current medicines, previous prescriptions and any recent test reports to your first visit.",
  },
};
