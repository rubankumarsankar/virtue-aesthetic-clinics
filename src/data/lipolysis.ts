import type { ServiceDetail } from "./service-details/types";

/**
 * /treatments/lipolysis-treatment — a standalone Body & Face Contouring page (no hub), built on the service-page template.
 * No before-and-after photos or testimonials (NMC Guidelines on Ethical Advertising). Do not publish any area as
 * "suitable" until the clinic confirms the product and its approval status for that area.
 */
export const lipolysis: ServiceDetail & { name: string; image: { src: string; alt: string } } = {
  name: "Lipolysis Treatment",
  image: {
    src: "/images/features/body-contouring/lipolysis-consultation.webp",
    alt: "Doctor preparing a treatment-area diagram for a lipolysis consultation",
  },
  meta: {
    title: "Lipolysis Treatment in Ambattur | Fat-Dissolving Injections",
    description: "Small pockets of stubborn fat? Learn how injection lipolysis works, who it suits, sessions and side effects. Not a weight-loss treatment.",
  },
  schema: { name: "Injection lipolysis", alternateName: "Fat-dissolving injections", procedureType: "PercutaneousProcedure" },
  hero: {
    kicker: "Understand Injection Lipolysis",
    words: [["Lipolysis"], ["Treatment", true], ["in"], ["Ambattur"]],
    lead: "Learn how fat-dissolving injections work, who they suit and their limits.",
    bookLabel: "Book a Lipolysis Consultation",
    badge: "Fat-Dissolving Injections",
  },
  quick: {
    title: "Injection Lipolysis at a Glance",
    text: "Injection lipolysis uses a series of small injections, usually containing deoxycholic acid, to destroy fat cells in a small, defined area. Deoxycholic acid (brand name Kybella in the US) is approved only for fat under the chin. In September 2026 the US FDA warned against using it elsewhere on the body after reports of nerve, muscle and vision problems, and against unapproved fat-dissolving products. It is not a weight-loss treatment and causes marked swelling for several days.",
    points: [
      "Approved use: fat under the chin (US FDA)",
      "Usually 2–4 sessions, about 4–6 weeks apart",
      "Swelling, bruising and numbness for several days are expected",
      "Given only by a doctor after assessment",
    ],
  },
  blocks: [
    {
      type: "callout",
      kicker: "How it works",
      title: "How Injection Lipolysis Works",
      text: "Deoxycholic acid is a substance the body makes to help digest fat. When injected into fat under the skin, it breaks down the walls of fat cells, and the body clears them over the following weeks. Some products also contain phosphatidylcholine. [Clinic to name the product used, its manufacturer and its regulatory status in India.]",
    },
    {
      type: "table",
      side: true,
      kicker: "Approved use",
      title: "Where Lipolysis Is Approved, and Where Caution Is Needed",
      headers: ["Area", "What to know"],
      rows: [
        ["Under the chin", "The approved use for deoxycholic acid (Kybella) in the US; see Double Chin Reduction"],
        ["Jowls, abdomen, arms, bra line, thighs", "Not approved for deoxycholic acid in the US; the FDA recommends against this use after reports of nerve, muscle and vision problems"],
        ["Around the eyes", "Not used: vision problems have been reported"],
        ["Areas treated at the clinic", "[Clinic to confirm, with the product and its approval status]"],
      ],
      links: { "Double Chin Reduction": "Double Chin Reduction" },
    },
    {
      type: "table",
      side: true,
      kicker: "Suitability",
      title: "Who May Suit Lipolysis and Who Should Avoid It",
      headers: ["May suit", "Should avoid"],
      rows: [
        ["A small, pinchable pocket of fat, especially under the chin", "Pregnancy or breastfeeding"],
        ["Stable weight and realistic expectations", "Infection or inflammation in the area"],
        ["People who cannot or prefer not to use devices", "Previous surgery or scarring in the area, or trouble swallowing (for the chin)"],
      ],
    },
    {
      type: "callout",
      kicker: "Procedure",
      title: "What Happens During Treatment",
      text: "The area is marked with a grid, numbed with ice or local anaesthetic, and injected with many small injections. A session takes about 15–30 minutes. Injections are given by a doctor: Dr. Abinaya RM [confirm injector].",
    },
    {
      type: "timeline",
      kicker: "After",
      title: "Swelling, Sessions and Side Effects",
      steps: [
        { title: "Swelling", text: "Expect noticeable swelling, tenderness, bruising and numbness for several days; under the chin this can last a week or more." },
        { title: "Sessions", text: "Most people need 2–4 sessions, about 4–6 weeks apart. Results appear gradually as swelling settles." },
        {
          title: "Possible Complications",
          items: [
            "Firm lumps or nodules, which can last months and may need treatment",
            "Under the chin: temporary nerve weakness causing an uneven smile, or difficulty swallowing",
            "Skin damage, hair loss at the injection site or infection, which are uncommon",
          ],
        },
      ],
    },
  ],
  related: ["Body Contouring"],
  faqTitle: "Frequently Asked Questions About Lipolysis",
  faqs: [
    { q: "Is lipolysis a weight-loss treatment?", a: "No. It reduces small, defined pockets of fat and does not lower body weight. It is not a substitute for diet and exercise." },
    { q: "Can fat-dissolving injections be used on the stomach?", a: "Deoxycholic acid is approved only for fat under the chin in the US, and the FDA has recommended against using it on other areas. The doctor will explain what is safe and approved for your area." },
    { q: "How long does swelling last after lipolysis?", a: "Swelling usually lasts several days and can last a week or more under the chin. Plan sessions away from important events." },
    { q: "How many lipolysis sessions will I need?", a: "Most people need two to four sessions, about four to six weeks apart." },
    { q: "Are lipolysis results permanent?", a: "Treated fat cells are destroyed, but remaining fat cells can grow with weight gain. Keeping a stable weight protects the result." },
  ],
  cta: {
    title: "Book a Lipolysis Consultation in Ambattur",
    text: "The doctor will assess the area, explain whether injections are suitable and approved for it, the product used and what side effects to expect, and suggest alternatives if they suit you better.",
  },
};
