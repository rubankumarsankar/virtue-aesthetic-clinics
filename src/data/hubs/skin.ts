import type { HubContent } from "./types";

export const skinHub: HubContent = {
  path: "/treatments/skin",
  name: "Skin & Dermatology",
  meta: {
    title: "Skin Treatments in Ambattur",
    description:
      "Explore dermatologist-assessed options for acne, scars, pigmentation and common skin concerns at Virtue Aesthetic Clinic, Ambattur.",
  },
  hero: {
    kicker: "Care for Different Skin Concerns",
    words: [["Skin"], ["Treatments", true], ["in"], ["Ambattur"]],
    size: 100,
    lead: "Understand your concern and explore treatment options assessed by a qualified clinician.",
    bookLabel: "Book a Skin Consultation",
    servicesLabel: "View All 11 Skin Services",
    // Spec: do not publish the reviewer line until the reviewer and date are confirmed. When confirmed, set e.g.
    // revline: "Medically reviewed by Dr. Abinaya RM [qualification – verify], Consultant Dermatologist · Last reviewed 28 Nov 2026",
    image: { src: "/images/hubs/skin/hero-v2.webp", alt: "Dermatologist examining a patient’s cheek with a dermatoscope" },
    imageAlt: "Dermatologist examining a patient's skin at Virtue Clinic",
    tint: "linear-gradient(120deg,#B9D3CD 0%,#6FA39B 60%,#316863 100%)",
    chipKicker: "Skin & Dermatology",
    chipTitle: "11 services in 3 groups",
    badge: "Diagnosis comes first",
    variant: "orbit",
    orbit: ["Acne", "Pigmentation", "Melasma", "Eczema", "Psoriasis", "Vitiligo", "Scars", "Warts & skin tags"],
  },
  intro: {
    kicker: "Start with the concern",
    title: "Medical and Cosmetic Skin Concerns",
    paragraphs: [
      "Skin concerns fall into two broad groups. Medical conditions, such as eczema, psoriasis, vitiligo and warts, need a diagnosis and often long-term management. Cosmetic concerns, such as tanning, marks and stretch marks, are about improving how the skin looks.",
      "Acne and pigmentation can belong to either group. Knowing which one you are dealing with shapes the treatment, the number of visits and what results are realistic.",
    ],
  },
  services: {
    anchor: "skin-services",
    kicker: "11 skin services",
    title: "Skin & Dermatology Services",
    text: "Eleven services in three groups. Select a service to read about the condition, the options and what to expect.",
    groups: ["Acne & Scarring", "Pigmentation & Skin Tone", "Medical Skin Conditions"],
    items: [
      { group: "Acne & Scarring", title: "Acne Treatment", text: "Acne ranges from blackheads and whiteheads to painful, deeper breakouts. Treatment depends on the type of acne, its severity and your skin. Prescription care usually comes first, before any procedure is considered.", cta: "Explore Acne Treatment", alt: "Clinician assessing acne-prone skin", image: { src: "/images/hubs/skin/acne-treatment.webp", alt: "Clinician assessing cheek acne before acne treatment" } },
      { group: "Acne & Scarring", title: "Acne Scar Treatment", text: "Acne scars differ in shape and depth, from narrow ice-pick scars to wider boxcar and rolling scars. Identifying the scar type helps decide which approach may help and how much improvement is realistic.", cta: "Explore Acne Scar Treatment", alt: "Close assessment of skin texture on the cheek", image: { src: "/images/hubs/skin/acne-scar-treatment.webp", alt: "Close-up of pitted acne scars on the cheek" } },
      { group: "Acne & Scarring", title: "Scar Revision", text: "For scars from injury or surgery that affect the texture or appearance of the skin. Options depend on the scar's type, size, location and age.", cta: "Explore Scar Revision", alt: "Clinician assessing a scar", image: { src: "/images/hubs/skin/scar-revision.webp", alt: "Clinician examining a healed forearm scar before scar revision" } },
      { group: "Acne & Scarring", title: "Stretch Mark Treatment", text: "Stretch marks form when skin stretches quickly, for example during pregnancy, growth spurts or weight change. Newer reddish marks and older pale marks respond differently, so their stage is checked first.", cta: "Explore Stretch Mark Treatment", alt: "Clinician assessing skin texture", image: { src: "/images/hubs/skin/stretch-mark-treatment.webp", alt: "Subtle natural stretch marks along an upper arm" } },
      { group: "Pigmentation & Skin Tone", title: "Pigmentation Treatment", text: "Dark spots, patches and uneven tone can come from sun exposure, hormones, inflammation or acne. The type and depth of the pigmentation decide which options are suitable.", cta: "Explore Pigmentation Treatment", alt: "Skin tone assessment during a consultation", image: { src: "/images/hubs/skin/pigmentation-treatment.webp", alt: "Clinician examining dark cheek spots during a pigmentation assessment" } },
      { group: "Pigmentation & Skin Tone", title: "Melasma Treatment", text: "Melasma causes brown or grey-brown patches, usually on the cheeks, forehead or upper lip. Sunlight can darken it and it can return after treatment, so care includes ongoing sun protection.", cta: "Explore Melasma Treatment", alt: "Clinician examining facial skin tone", image: { src: "/images/hubs/skin/melasma-treatment.webp", alt: "Brown melasma patches across the cheeks" } },
      { group: "Pigmentation & Skin Tone", title: "Tan Removal", text: "A sun tan is darkening caused by sun exposure. Treatment aims to bring the skin back towards its natural tone, not to lighten it beyond that.", cta: "Explore Tan Removal", alt: "Skin tone check on sun-exposed skin", image: { src: "/images/hubs/skin/tan-removal.webp", alt: "Sun-exposed forearm with a subtle watch tan line" } },
      { group: "Medical Skin Conditions", title: "Eczema Treatment", text: "Eczema causes dry, itchy and inflamed skin that can flare and settle. Treatment aims to control symptoms, reduce flare-ups and identify triggers.", cta: "Explore Eczema Treatment", alt: "Dermatologist examining skin on the arm", image: { src: "/images/hubs/skin/eczema-treatment.webp", alt: "Clinician examining a dry eczema patch on the arm" } },
      { group: "Medical Skin Conditions", title: "Psoriasis Treatment", text: "Psoriasis is a long-term condition that causes raised, scaly patches. It is not contagious. Treatment depends on its type, severity and location, and aims to keep symptoms under control.", cta: "Explore Psoriasis Treatment", alt: "Clinical skin examination", image: { src: "/images/hubs/skin/psoriasis-treatment.webp", alt: "Clinician examining a scaly psoriasis plaque on the elbow" } },
      { group: "Medical Skin Conditions", title: "Vitiligo Treatment", text: "Vitiligo causes white patches where the skin has lost its pigment. The doctor assesses the pattern and extent of the patches before discussing options to make them less visible or restore some colour.", cta: "Explore Vitiligo Treatment", alt: "Dermatologist assessing skin pigment", image: { src: "/images/hubs/skin/vitiligo-treatment.webp", alt: "Clinician examining vitiligo patches on the back of a hand" } },
      { group: "Medical Skin Conditions", title: "Wart & Skin Tag Removal", slug: "wart-skin-tag-removal", text: "Warts are contagious skin growths caused by the human papillomavirus (HPV); skin tags are harmless, soft flaps of skin that often appear in skin folds. The doctor first confirms what the growth is, then discusses removal options based on its size, number and location.", cta: "Explore Wart & Skin Tag Removal", alt: "Dermatologist examining a skin growth", image: { src: "/images/hubs/skin/wart-removal.webp", alt: "Clinician examining a raised finger wart with a dermatoscope" } },
    ],
  },
  assess: {
    kicker: "Clinical assessment",
    title: "What a Dermatologist Looks At",
    image: { src: "/images/hubs/skin/assessment.webp", alt: "Dermatologist checking a patient's forearm with a dermatoscope" },
    imageAlt: "Clinician assessing skin with a dermatoscope",
    tint: "linear-gradient(160deg,#E6EFED,#8DB8B0)",
    badge: "Every skin tone is considered",
    rows: [
      { title: "Your Skin Tone", text: "Brown and darker skin tones, common in India, are more likely to develop dark marks after inflammation. This is called post-inflammatory hyperpigmentation. Acne, eczema and some peels or lasers can trigger it, so your skin tone is considered in every plan." },
      { title: "Your Medicines and Past Treatments", text: "Medicines, earlier treatments and the products you use can affect both the diagnosis and which options are safe for you." },
      { title: "Signs That Need Prompt Attention", text: "See a doctor soon if a mole or spot changes in size, shape or colour, becomes painful, itchy, bleeds or crusts, or if a new mark does not go away within a few weeks." },
    ],
  },
  consult: [
    { title: "Tell Us What You Have Noticed", text: "Share the concern, how long it has been there, and any creams, medicines or treatments you have already tried." },
    { title: "A Dermatologist Examines Your Skin", text: "Your skin tone, history and the concern itself are assessed, so the cause can be understood before any treatment is discussed." },
    { title: "Understand Your Options", text: "If treatment is suitable, the doctor explains the options that may be considered, the likely number of visits, possible side effects and aftercare, so you can decide in your own time." },
  ],
  expect: {
    kicker: "Realistic expectations",
    title: "What to Expect From Skin Treatment",
    cards: [
      { title: "Long-Term Conditions Are Managed, Not Cured", text: "Psoriasis and eczema currently have no cure, but treatment can control symptoms and reduce flare-ups. Vitiligo patches are usually permanent. Treatment may make them less noticeable or restore some colour, but results vary and may not last." },
      { title: "Pigmentation Needs Ongoing Sun Protection", text: "Sunlight can darken existing pigmentation and cause new patches, and melasma can return after treatment. Daily broad-spectrum sunscreen is part of most pigmentation plans." },
      { title: "Scars and Marks Improve Gradually", text: "Treatments for scars and stretch marks aim to improve texture and appearance over several sessions. Complete removal is not usually a realistic goal." },
      { title: "Side Effects and Aftercare", text: "Procedures such as peels and lasers can cause temporary redness, peeling or darkening. Following the aftercare advice, especially sun protection, helps lower this risk." },
    ],
  },
  approach: {
    title: "Skin Care at Virtue",
    text: "Skin consultations are led by Dr. Abinaya RM, Consultant Dermatologist [qualification – verify]. Plans start with a diagnosis and may combine prescription treatment with in-clinic procedures where suitable.",
  },
  faqTitle: "Frequently Asked Questions About Skin Treatments",
  faqs: [
    { q: "Are acne treatment and acne scar treatment the same?", a: "No. Acne treatment controls active breakouts. Acne scar treatment improves the texture left behind after acne has settled. Active acne is usually treated first, because new breakouts can cause new scars." },
    { q: "What is the difference between pigmentation and melasma?", a: "Pigmentation is a broad term for any darkening of the skin. Melasma is one specific type, usually seen as symmetrical patches on the face and linked to sunlight and hormones. A doctor can tell them apart." },
    { q: "Is tan removal the same as skin whitening?", a: "No. Tan removal aims to reduce darkening caused by the sun and bring the skin back towards its natural tone. It does not change your natural skin colour." },
    { q: "Do darker skin tones need a different approach?", a: "Often, yes. Darker skin is more likely to develop dark marks after inflammation or some procedures, so the doctor may adjust the choice of treatment and its strength." },
    { q: "Will I need medicines, a procedure, or both?", a: "It depends on the concern. Acne, eczema and psoriasis are usually treated first with prescription creams or medicines. Procedures may be added for scars, pigmentation or warts, or when medicines alone are not enough." },
    { q: "How many sessions will I need?", a: "It varies with the condition, the treatment and how your skin responds. Your doctor can give a likely schedule after the assessment." },
  ],
  cta: {
    title: "Book a Skin Consultation in Ambattur",
    text: "Tell us what you have noticed and how long it has been there. The doctor will confirm what it is and explain your options.",
  },
};
