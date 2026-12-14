import type { HubContent } from "./types";

export const rejuvenationHub: HubContent = {
  path: "/treatments/skin-rejuvenation",
  name: "Skin Rejuvenation & Aesthetics",
  meta: {
    title: "Skin Rejuvenation & Aesthetic Treatments in Ambattur",
    description:
      "Skin rejuvenation at Virtue Aesthetic Clinic, Ambattur: chemical peels, clinical facials, PRP facials, mesotherapy, anti-ageing, skin tightening, and brow, lash and lip enhancement — planned around your timeline.",
  },
  hero: {
    kicker: "Refresh Your Skin with a Personalised Plan",
    words: [["Skin"], ["Rejuvenation", true], ["&"], ["Aesthetic"], ["Treatments"], ["in"], ["Ambattur"]],
    size: 80,
    lead: "Explore aesthetic options and understand which treatments may be suitable for your concern.",
    bookLabel: "Book a Consultation",
    servicesLabel: "View All 10 Services",
    image: { src: "/images/hubs/rejuvenation/hero-v2.webp", alt: "Clinician discussing skin rejuvenation with a patient holding a mirror" },
    imageAlt: "Skin rejuvenation consultation at aesthetic dermatology clinic",
    tint: "linear-gradient(120deg,#F1E4D4 0%,#D9B98A 60%,#8A6A52 100%)",
    chipKicker: "Rejuvenation",
    chipTitle: "10 services in 4 groups",
    badge: "Planned around your timeline",
    variant: "mosaic",
    mosaic: [
      { src: "/images/hubs/rejuvenation/mosaic-portrait.webp", alt: "Close editorial portrait of mature South Indian woman with natural fine lines and warm light" },
      { src: "/images/hubs/rejuvenation/mosaic-tools.webp", alt: "Still life of neatly arranged facial care tools and folded white towels" },
    ],
  },
  intro: {
    kicker: "About this category",
    title: "Rejuvenation and Aesthetic Care",
    paragraphs: [
      "This category is for improving how your skin looks and feels: dullness, rough texture, congested pores, fine lines or early loss of firmness. It also includes cosmetic enhancements for brows, lashes and lips.",
      "Most of these treatments are elective. Results build over a course of sessions and fade over time, so maintenance is part of the plan.",
    ],
  },
  services: {
    anchor: "rejuvenation-services",
    kicker: "10 rejuvenation services",
    title: "Skin Rejuvenation & Aesthetic Services",
    text: "Ten services in four groups. Select a service to read about suitability, the procedure and what to expect.",
    groups: ["Peels & Facials", "PRP & Mesotherapy", "Ageing & Firmness", "Brow, Lash & Lip"],
    items: [
      { group: "Peels & Facials", title: "Chemical Peel Treatment", text: "A peel uses an acid solution to remove the outer layers of skin, helping with dullness, uneven texture and mild marks. Light peels heal within days; deeper peels take longer. Brown skin needs careful peel selection to avoid pigment problems.", cta: "Explore Chemical Peel Treatment", alt: "Chemical peel being applied in clinic", image: { src: "/images/hubs/rejuvenation/chemical-peel-treatment.webp", alt: "Clinician brushing a thin clear peel onto a cheek" } },
      { group: "Peels & Facials", title: "Facial Treatments", text: "Clinical facials that cleanse, exfoliate and hydrate, chosen to suit your skin type and concern.", tbc: "[Confirm the facials offered, e.g. HydraFacial or medi-facial.]", cta: "Explore Facial Treatments", alt: "Clinical facial treatment room", image: { src: "/images/hubs/rejuvenation/facial-treatments.webp", alt: "Clinician using a hydration handpiece during a clinical facial" } },
      { group: "Peels & Facials", title: "Skin Exfoliation & Extraction", slug: "exfoliation-extraction", text: "Removes dead skin and clears blackheads and whiteheads under hygienic conditions. Suitable for congested skin. Inflamed acne needs medical treatment instead.", cta: "Explore Exfoliation & Extraction", alt: "Exfoliation tools on a sterile tray", image: { src: "/images/hubs/rejuvenation/skin-exfoliation-extraction.webp", alt: "Sealed comedone extractor and clean gauze laid out on a tray" } },
      { group: "PRP & Mesotherapy", title: "PRP Facial Treatment", slug: "prp-facial", text: "Platelet-rich plasma prepared from your own blood is applied to the face to improve texture and skin quality. Results vary and usually need more than one session.", tbc: "[Confirm method: microneedling, injections or both.]", cta: "Explore PRP Facial Treatment", alt: "PRP facial preparation", image: { src: "/images/hubs/rejuvenation/prp-facial-treatment.webp", alt: "Capped PRP vial and facial preparation tray" } },
      { group: "PRP & Mesotherapy", title: "Facial Mesotherapy", text: "Fine injections deliver a solution into the skin to improve hydration and texture. The doctor should name the exact ingredients before treatment.", tbc: "[Confirm ingredients used.]", cta: "Explore Facial Mesotherapy", alt: "Facial mesotherapy setup", image: { src: "/images/hubs/rejuvenation/facial-mesotherapy.webp", alt: "Capped facial mesotherapy vials and sealed syringes on a tray" } },
      { group: "Ageing & Firmness", title: "Anti-Aging Treatments", text: "A starting point for fine lines, dullness, uneven texture and early loss of firmness. Options from this page and the Laser category are combined based on which signs of ageing concern you most.", cta: "Explore Anti-Aging Treatments", alt: "Skin consultation about fine lines", image: { src: "/images/hubs/rejuvenation/anti-aging-treatments.webp", alt: "Mature woman with natural fine lines talking with clinician" } },
      { group: "Ageing & Firmness", title: "Skin Tightening Treatment", slug: "skin-tightening", text: "For mild to moderate sagging of the face, neck or body. Explains non-surgical options such as HIFU and radiofrequency, what they can achieve, and why results are more modest than surgery.", cta: "Explore Skin Tightening", alt: "Skin tightening consultation", image: { src: "/images/hubs/rejuvenation/skin-tightening-treatment.webp", alt: "Clinician checking the jawline during a skin tightening consultation" } },
      { group: "Brow, Lash & Lip", title: "Brow Enhancement", text: "Cosmetic brow work to improve shape or fullness. Ask about the pigment or product used, hygiene and how long results last.", tbc: "[Confirm technique: microblading, tinting, lamination or other.]", cta: "Explore Brow Enhancement", alt: "Brow enhancement session", image: { src: "/images/hubs/rejuvenation/brow-enhancement.webp", alt: "Clinician mapping eyebrow shape with a pencil during a brow consultation" } },
      { group: "Brow, Lash & Lip", title: "Lash Enhancement", text: "Cosmetic lash services. Aftercare and how often touch-ups are needed vary by technique.", tbc: "[Confirm technique: lift, tint, extensions or other.]", cta: "Explore Lash Enhancement", alt: "Lash enhancement session", image: { src: "/images/hubs/rejuvenation/lash-enhancement.webp", alt: "Clinician holding a lash brush beside a patient’s closed eye" } },
      { group: "Brow, Lash & Lip", title: "Lip Pigmentation Treatment", slug: "lip-pigmentation", text: "For dark or uneven lip colour. Treatment may be medical, finding and treating the cause, or cosmetic, using pigment to even out lip tone.", tbc: "[Confirm which the clinic offers.]", cta: "Explore Lip Pigmentation Treatment", alt: "Lip assessment in clinic", image: { src: "/images/hubs/rejuvenation/lip-pigmentation-treatment.webp", alt: "Clinician examining uneven lip pigmentation" } },
    ],
  },
  assess: {
    kicker: "Understanding the category",
    title: "Understanding Skin Ageing",
    image: { src: "/images/hubs/rejuvenation/assessment.webp", alt: "Clinician and a mature patient discussing skin ageing with a hand mirror" },
    imageAlt: "Doctor discussing skin goals with a patient",
    tint: "linear-gradient(160deg,#F1E4D4,#D9B98A)",
    badge: "Different changes, different care",
    rows: [
      { title: "What Changes With Age", text: "Over time the skin makes less collagen, loses some firmness and renews itself more slowly. Sun exposure speeds this up and adds uneven tone and fine lines. Different changes need different treatments." },
      { title: "Medical Procedures and Cosmetic Services", text: "Peels, PRP and mesotherapy are medical procedures planned by a doctor. Brow, lash and lip enhancements are cosmetic services. [Confirm who performs each cosmetic service and their training.]" },
    ],
  },
  consult: [
    { title: "Share Your Goals", text: "Tell us what bothers you most about your skin, and whether you have a wedding or event coming up." },
    { title: "Skin Assessment", text: "The doctor checks your skin type, concerns and history before suggesting any treatment." },
    { title: "A Plan Around Your Timeline", text: "Options that may be considered are explained after assessment, with downtime, maintenance and possible side effects, so you can decide whether to proceed." },
  ],
  expect: {
    kicker: "Planning",
    title: "Planning Your Rejuvenation Treatment",
    cards: [
      { title: "Results Need Maintenance", text: "Light peels and facials usually need a series of sessions, and results fade without upkeep. Daily sunscreen helps maintain them." },
      { title: "Downtime and Side Effects", text: "Light peels can cause a few days of redness and flaking. Medium peels take one to two weeks to heal. Temporary darkening or redness can follow some procedures, especially in brown skin." },
      { title: "Before a Wedding or Event", text: "Plan rejuvenation treatments several weeks ahead, not the week before. That leaves time for any redness or peeling to settle and for a second session if needed." },
      { title: "Hygiene for Cosmetic Procedures", text: "Anything that breaks the skin, such as needles or pigment, should use sterile, single-use parts. It is reasonable to ask how equipment is cleaned." },
    ],
  },
  approach: {
    title: "Rejuvenation at Virtue",
    text: "Rejuvenation plans are made by [Dr. Deepak Raj, Consultant Dermatologist – verify] after checking your skin type and goals. Cosmetic services are performed by [name/role – verify].",
  },
  faqTitle: "Frequently Asked Questions About Skin Rejuvenation",
  faqs: [
    { q: "What is the difference between a chemical peel and a facial?", a: "A peel uses an acid to remove the outer layers of skin and can cause a few days of flaking. A facial cleanses, exfoliates and hydrates more gently, with little or no downtime." },
    { q: "How often should I have a peel or facial?", a: "It depends on the treatment and your skin. Light peels are often done as a series a few weeks apart, then as occasional maintenance. The doctor will suggest a schedule." },
    { q: "How far before my wedding should I start?", a: "Ideally a few months ahead, so a course of sessions can be completed and the skin has settled. Avoid trying a new peel or procedure in the final week." },
    { q: "Are PRP facials safe?", a: "PRP uses your own blood, so allergic reactions are unlikely. Bruising, swelling and redness are common for a short time. It should be done under sterile conditions." },
    { q: "Are brow and lip pigment procedures permanent?", a: "They are long-lasting but not permanent. Pigment fades over time, so touch-ups are usually needed. [Clinic to confirm typical touch-up intervals for its technique.]" },
    { q: "Will these treatments stop my skin from ageing?", a: "No. They can improve how the skin looks and feels, but ageing continues. Sun protection and maintenance help results last longer." },
  ],
  cta: {
    title: "Book a Rejuvenation Consultation in Ambattur",
    text: "Tell us what bothers you most about your skin and whether you have an event coming up. The doctor will plan treatments around your timeline.",
  },
};
