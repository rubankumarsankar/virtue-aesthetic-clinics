import type { HubContent } from "./types";

export const hairHub: HubContent = {
  path: "/treatments/hair",
  name: "Hair & Scalp",
  meta: {
    title: "Hair & Scalp Treatments in Ambattur",
    description:
      "Explore hair and scalp treatment options at Virtue Aesthetic Clinic, Ambattur, including assessment-led care for hair loss and restoration concerns.",
  },
  hero: {
    kicker: "Hair & Scalp Care, Guided by Assessment",
    words: [["Hair"], ["&"], ["Scalp"], ["Treatments", true], ["in"], ["Ambattur"]],
    size: 92,
    lead: "Explore available options for hair fall, thinning and hair restoration.",
    bookLabel: "Book a Hair Consultation",
    servicesLabel: "View All 5 Hair Services",
    image: { src: "/images/hubs/hair/hero-v2.webp", alt: "Clinician checking scalp health and hair density during a hair consultation" },
    imageAlt: "Dermatologist assessing hair and scalp health",
    tint: "linear-gradient(120deg,#F1E4D4 0%,#D2A98F 60%,#8A6A52 100%)",
    chipKicker: "Hair & Scalp",
    chipTitle: "5 services in 2 groups",
    badge: "Find the cause first",
    variant: "full",
    glass: [
      { kicker: "Treating hair loss", text: "Hair loss treatment · PRP · Hair boosters" },
      { kicker: "Restoring appearance", text: "Hair transplant · Scalp micropigmentation" },
    ],
  },
  intro: {
    kicker: "Understand the cause",
    title: "Hair Fall, Thinning and Hair Restoration",
    paragraphs: [
      "Losing some hair every day is normal, usually around 50 to 100 hairs. It becomes a concern when shedding increases, the hair looks thinner, or bald patches appear.",
      "The cause decides the treatment. Shedding after an illness, stress or a nutritional deficiency often settles once the cause is treated. Pattern hair loss, which tends to run in families, is long-term and needs a different plan.",
    ],
  },
  services: {
    anchor: "hair-services",
    kicker: "5 hair services",
    title: "Hair & Scalp Services",
    text: "Five services in two groups. Select a service to read about suitability, the procedure and what to expect.",
    groups: ["Treating Hair Loss", "Restoring Appearance"],
    items: [
      { group: "Treating Hair Loss", title: "Hair Fall & Hair Loss Treatment", slug: "hair-loss-treatment", text: "The starting point if you notice more shedding, thinning or patches. The doctor identifies the type and likely cause of your hair loss, including tests where needed, before recommending treatment.", tbc: "[Confirm assessment methods, e.g. trichoscopy, blood tests.]", cta: "Explore Hair Loss Treatment", alt: "Doctor examining hair density at the crown", image: { src: "/images/hubs/hair/hair-fall-hair-loss-treatment.webp", alt: "Clinician examining a thinning crown during a hair loss assessment" } },
      { group: "Treating Hair Loss", title: "PRP Hair Treatment", text: "PRP (platelet-rich plasma) is prepared from a small sample of your own blood and injected into the scalp. It may be considered for some types of thinning, often as part of a wider plan. Results vary between people.", cta: "Explore PRP Hair Treatment", alt: "PRP preparation in a clinic setting", image: { src: "/images/hubs/hair/prp-hair-treatment.webp", alt: "Capped PRP sample on a tray during a scalp assessment" } },
      { group: "Treating Hair Loss", title: "Hair Boosters (Mesotherapy & Exosomes)", slug: "hair-boosters", text: "Hair boosters are scalp injections that aim to support thinning hair. They include mesotherapy, which delivers a blend of nutrients, and exosome therapy, a newer option with limited evidence so far. The doctor explains the product, sessions and suitability for your type of hair loss.", tbc: "[Confirm products used.]", cta: "Explore Hair Boosters", alt: "Scalp booster treatment in a clinic room", image: { src: "/images/hubs/hair/hair-boosters-mesotherapy-exosomes.webp", alt: "Clinician examining the scalp before discussing hair boosters" } },
      { group: "Restoring Appearance", title: "Hair Transplant", text: "A surgical procedure that moves hair follicles from a donor area, usually the back of the head, to thinning or bald areas. Suitability depends on the type of hair loss, the donor hair available and your expectations.", tbc: "[Confirm technique (e.g. FUE) and the operating surgeon.]", cta: "Explore Hair Transplant", alt: "Hair transplant procedure room", image: { src: "/images/hubs/hair/hair-transplant.webp", alt: "Clinician marking the hairline during a hair transplant consultation" } },
      { group: "Restoring Appearance", title: "Scalp Micropigmentation", text: "A cosmetic procedure that places fine pigment dots in the scalp to create the look of short hair or greater density. It does not grow hair, and touch-ups are usually needed over time.", cta: "Explore Scalp Micropigmentation", alt: "Scalp micropigmentation equipment", image: { src: "/images/hubs/hair/scalp-micropigmentation.webp", alt: "Close illustration of a shaved scalp with subtle stippled hairline texture" } },
    ],
  },
  assess: {
    kicker: "Clinical assessment",
    title: "How Hair Loss Is Assessed",
    image: { src: "/images/hubs/hair/assessment.webp", alt: "Clinician using a trichoscope to inspect an adult woman's scalp" },
    imageAlt: "Doctor examining the scalp with magnification",
    tint: "linear-gradient(160deg,#F6EDE2,#D2A98F)",
    badge: "The pattern is the first clue",
    rows: [
      { title: "The Pattern of Hair Loss", text: "A receding hairline or thinning crown, a widening parting, round bald patches and overall shedding each point to different causes. The pattern is usually the first clue." },
      { title: "Your Health and Recent Events", text: "Recent illness, stress, rapid weight loss, iron deficiency or new medicines can all trigger temporary shedding. The doctor will ask about these and may suggest blood tests." },
      { title: "Your Scalp", text: "Dandruff, itching, redness or scaling can point to a scalp condition that needs treating alongside the hair loss. [Confirm whether trichoscopy (scalp magnification) is used.]" },
      { title: "When to See a Doctor Promptly", text: "Book an assessment soon if hair falls out suddenly, comes out in patches, or comes with an itchy, painful or scaly scalp." },
    ],
  },
  consult: [
    { title: "Share Your Hair History", text: "Note when the hair fall started, any recent illness, stress or change in medicines, and whether hair loss runs in your family." },
    { title: "Hair and Scalp Assessment", text: "The doctor looks at the pattern of hair loss and the health of your scalp, and may suggest blood tests to help find the cause." },
    { title: "Understand Your Options", text: "Medical, in-clinic, surgical or cosmetic options are explained after assessment, with realistic timelines, possible risks and aftercare." },
  ],
  expect: {
    kicker: "Choosing a treatment",
    title: "Choosing Between Hair Treatments",
    cards: [
      {
        title: "Four Kinds of Approach",
        list: [
          "Medical: prescription medicines or lotions, usually the first step for pattern hair loss",
          "In-clinic: PRP or hair boosters (mesotherapy and exosomes), considered for some types of thinning",
          "Surgical: a hair transplant for established bald or thin areas",
          "Cosmetic: scalp micropigmentation to improve the look of density without regrowth",
        ],
      },
      { title: "What Results to Expect", text: "No hair loss treatment works for everyone. Medicines for pattern hair loss work only while you keep using them. Hair grows slowly, so changes are judged over months, not weeks." },
      { title: "Is a Transplant Right for You?", text: "A transplant usually suits people whose hair loss pattern has stabilised and who have enough donor hair. It does not stop hair loss in untreated areas, so medical treatment may still be needed afterwards." },
      { title: "Risks and Aftercare", text: "Scalp injections can cause temporary pain, swelling or bruising. A transplant is surgery and carries risks such as infection and scarring, and the transplanted hairs often shed before regrowing. Your doctor will explain aftercare for the option you choose." },
    ],
  },
  approach: {
    title: "Hair Care at Virtue",
    text: "Hair consultations are led by Dr. Abinaya RM, Consultant Dermatologist [qualification – verify]. Hair transplants are performed by [surgeon name and qualification – verify] at [location – verify].",
  },
  faqTitle: "Frequently Asked Questions About Hair Treatments",
  faqs: [
    { q: "How much hair fall is normal?", a: "Losing around 50 to 100 hairs a day is normal. If you are losing more, your hair looks thinner, or you notice patches, get it assessed." },
    { q: "Is hair loss permanent?", a: "It depends on the cause. Hair lost to illness, stress or deficiency often grows back once the cause is treated. Pattern hair loss is permanent, but treatment can help slow it." },
    { q: "Can hair fall be treated without a transplant?", a: "Yes. Many people are treated with medicines or in-clinic treatments. A transplant is usually considered only for established bald or thin areas." },
    { q: "Does PRP work for everyone?", a: "No. Results vary, and PRP suits some types of hair loss better than others. The doctor will tell you whether it is worth trying for your pattern of hair loss." },
    { q: "What are hair boosters?", a: "Hair boosters are injectable scalp treatments, such as mesotherapy and exosome therapy, used for some types of thinning. They are not a substitute for treating the cause of hair loss, and results vary." },
    { q: "Is scalp micropigmentation the same as a hair transplant?", a: "No. A transplant moves real hair follicles. Scalp micropigmentation is cosmetic pigment that creates the look of hair but does not grow any." },
    { q: "Do women get pattern hair loss?", a: "Yes. In women it usually shows as thinning on the top of the head and a widening parting, rather than a receding hairline. It is assessed and treated differently from male pattern hair loss." },
  ],
  cta: {
    title: "Book a Hair Consultation in Ambattur",
    text: "Note when the hair fall started and any recent illness, stress or change in medicines. It helps the doctor find the cause faster.",
  },
};
