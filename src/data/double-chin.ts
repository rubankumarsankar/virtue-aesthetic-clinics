import type { ServiceDetail } from "./service-details/types";

/**
 * /treatments/double-chin-reduction — a standalone Body & Face Contouring page (no hub), built on the service-page template.
 * The options table links each treatment page and does not repeat procedure details. No before-and-after photos.
 */
export const doubleChin: ServiceDetail & { name: string; image: { src: string; alt: string } } = {
  name: "Double Chin Reduction",
  image: {
    src: "/images/features/body-contouring/double-chin-assessment.webp",
    alt: "Clinician assessing the area beneath a patient's chin during a consultation",
  },
  meta: {
    title: "Double Chin Reduction in Ambattur | Non-Surgical Options",
    description: "Fullness under the chin? Compare non-surgical double chin treatments, from fat-dissolving injections to skin tightening, in Ambattur.",
  },
  // Brief: MedicalWebPage about "Submental fullness" with an ItemList of the linked pages; marked up as the condition.
  schema: { type: "condition", name: "Submental fullness", alternateName: "Double chin" },
  hero: {
    kicker: "Explore Double Chin Reduction",
    words: [["Double"], ["Chin"], ["Reduction", true], ["in"], ["Ambattur"]],
    lead: "Understand non-surgical options for fullness under the chin.",
    bookLabel: "Book a Double Chin Assessment",
    badge: "Non-Surgical Options",
  },
  quick: {
    title: "Double Chin Reduction at a Glance",
    text: "A double chin can be caused by fat under the chin, loose skin, or both, and genetics and jaw shape play a part, so slim people can have one too. Fat can be reduced with fat-dissolving injections or cryolipolysis; loose skin can be firmed with HIFU or radiofrequency. The right treatment depends on what is causing the fullness, which is why it starts with an assessment.",
    points: [
      "Cause decides the treatment: fat, loose skin or both",
      "Results build gradually over weeks to months",
      "Combining fat reduction and skin tightening is common",
      "Large amounts of fat or loose skin may suit surgery better",
    ],
  },
  blocks: [
    {
      type: "grid",
      kicker: "Causes",
      title: "What Causes a Double Chin?",
      cols: 2,
      items: [
        "Fat under the chin, which can be inherited even at a healthy weight",
        "Loose skin from ageing or weight change",
        "Jaw and chin shape, such as a small or set-back chin",
        "Weight gain",
      ],
    },
    {
      type: "table",
      kicker: "Options",
      title: "Which Treatment for Which Cause",
      headers: ["Main cause", "Options usually considered", "Read more"],
      rows: [
        ["Small to moderate fat, firm skin", "Fat-dissolving injections (deoxycholic acid) [confirm] or cryolipolysis with a chin applicator [confirm]", "Lipolysis Treatment · Body Contouring"],
        ["Loose skin, little fat", "HIFU or radiofrequency skin tightening", "HIFU Treatment · RF Skin Tightening"],
        ["Both fat and loose skin", "Fat reduction first, then skin tightening", "Planned at consultation"],
        ["Large amount of fat or very loose skin", "Surgical opinion (chin liposuction or neck lift)", "Referral discussed at consultation"],
      ],
      links: {
        "Lipolysis Treatment": "Lipolysis Treatment",
        "Body Contouring": "Body Contouring",
        "HIFU Treatment": "HIFU Treatment",
        "RF Skin Tightening": "RF Skin Tightening",
      },
    },
    {
      type: "callout",
      kicker: "Expectations",
      title: "What to Expect",
      text: "Fat reduction shows gradually over 1–3 months, and skin tightening over 2–3 months. Most people need more than one session. Results last if weight stays stable.",
    },
    {
      type: "callout",
      kicker: "Surgery",
      title: "When Surgery May Suit Better",
      text: "If there is a large amount of fat or heavy, loose neck skin, non-surgical treatments give limited change. The doctor will tell you honestly if a surgical opinion would serve you better.",
    },
  ],
  related: ["Lipolysis Treatment", "Body Contouring", "HIFU Treatment", "RF Skin Tightening"],
  faqTitle: "Frequently Asked Questions About Double Chin Reduction",
  faqs: [
    { q: "Can exercises get rid of a double chin?", a: "Facial or neck exercises cannot remove fat from one area. Overall weight loss can help if the fullness is due to weight, but inherited fat often remains." },
    { q: "Why do I have a double chin if I am not overweight?", a: "Genetics, jaw shape and where your body stores fat can cause a double chin at a healthy weight. Loose skin with age can add to it." },
    { q: "Which double chin treatment works best?", a: "It depends on the cause. Fat responds to fat-reduction treatments, while loose skin responds to tightening. Many people need a combination." },
    { q: "Is double chin reduction permanent?", a: "Treated fat cells are removed, but weight gain and ageing can change the area. Skin tightening results fade gradually and may need maintenance." },
  ],
  cta: {
    title: "Book a Double Chin Assessment in Ambattur",
    text: "The doctor will check whether fat, loose skin or both cause the fullness under your chin, and recommend the option, or combination, that suits you.",
  },
};
