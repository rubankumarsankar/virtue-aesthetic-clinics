import type { ServiceDetail } from "./service-details/types";

/**
 * /treatments/body-contouring — a standalone Body & Face Contouring page (no hub), built on the service-page template.
 * Rewritten for the client's confirmed technologies (cryolipolysis, radiofrequency, ultrasound cavitation); no muscle
 * stimulation. No before-and-after photos or testimonials (NMC Guidelines on Ethical Advertising). No "weight loss",
 * "inch loss", "melt fat" or "permanent" wording.
 */
export const bodyContouring: ServiceDetail & { name: string; image: { src: string; alt: string } } = {
  name: "Body Contouring",
  image: {
    src: "/images/features/body-contouring/body-contouring-consultation.webp",
    alt: "Clinician assessing the abdomen during a non-surgical body contouring consultation",
  },
  meta: {
    title: "Body Contouring in Ambattur | Cryo, RF & Cavitation",
    description: "Stubborn fat that diet and exercise won't shift? Learn how non-surgical body contouring works, who it suits and its limits, in Ambattur.",
  },
  schema: {
    name: "Non-surgical body contouring",
    alternateName: ["Cryolipolysis", "Radiofrequency body contouring", "Ultrasound cavitation"],
    procedureType: "NoninvasiveProcedure",
  },
  hero: {
    kicker: "Explore Body Contouring Options",
    words: [["Body"], ["Contouring", true], ["in"], ["Ambattur"]],
    lead: "Understand the available procedure, suitability and limitations.",
    bookLabel: "Book a Body Contouring Consultation",
    badge: "Cryo, RF & Cavitation",
  },
  quick: {
    title: "Body Contouring at a Glance",
    text: "Non-surgical body contouring reduces small areas of stubborn fat without surgery. At Virtue, three technologies are used: cryolipolysis (controlled cooling), radiofrequency (heat) and ultrasound cavitation (sound waves). It suits people close to a healthy weight with pinchable fat on areas such as the abdomen, love handles, thighs or arms. It is not a weight-loss treatment: studies of cryolipolysis show about a 10–25% reduction in the treated fat layer, appearing gradually over 1–3 months.",
    points: [
      "Not a weight-loss treatment or a substitute for diet and exercise",
      "Results build over 1–3 months as the body clears treated fat",
      "Most people need more than one session or area",
      "Little or no downtime",
    ],
  },
  blocks: [
    {
      type: "table",
      kicker: "Technologies",
      title: "Cryolipolysis vs Radiofrequency vs Ultrasound Cavitation",
      headers: ["", "Cryolipolysis", "Radiofrequency (RF)", "Ultrasound cavitation"],
      rows: [
        ["How it works", "Controlled cooling damages fat cells, which the body clears over weeks", "Heat warms fat and the deeper skin; may also firm skin", "Low-frequency sound waves disrupt fat cells"],
        ["Feels like", "Pulling and intense cold, then numbness", "Warm massage", "Warmth and a buzzing or ringing sound"],
        ["Sessions", "Often 1–2 per area [confirm]", "A course, often weekly [confirm]", "A course, often weekly [confirm]"],
        ["Evidence", "Most studied of the three", "Moderate; results vary by device", "Limited; results vary"],
        ["Device at the clinic", "[brand and model]", "[brand and model]", "[brand and model]"],
      ],
      note: "The doctor may combine technologies, for example cryolipolysis for a bulge and RF for skin firmness.",
    },
    {
      type: "table",
      side: true,
      kicker: "Candidates",
      title: "Who Is a Good Candidate?",
      headers: ["Usually suits", "Usually not suitable"],
      rows: [
        ["Close to a healthy weight, with pinchable fat in specific areas", "Wanting to lose weight or treat obesity"],
        ["Areas such as the abdomen, love handles, back, thighs or upper arms", "Loose, hanging skin (surgery or skin tightening may suit better)"],
        ["Realistic expectations and a stable weight", "Fat that is deep inside the abdomen rather than under the skin"],
      ],
      links: { "skin tightening": "RF Skin Tightening" },
    },
    {
      type: "grid",
      kicker: "Avoid",
      title: "Who Should Not Have It",
      cols: 2,
      items: [
        "Pregnancy or breastfeeding",
        "Cryolipolysis: cold-related conditions such as cold urticaria, cryoglobulinaemia or paroxysmal cold haemoglobinuria",
        "Radiofrequency: a pacemaker or other implanted electronic device, or metal implants in the area",
        "A hernia, recent surgery, open wound or skin infection in the treatment area",
      ],
    },
    {
      type: "table",
      side: true,
      kicker: "Results",
      title: "Results Timeline",
      headers: ["Time", "What to expect"],
      rows: [
        ["Day of treatment", "Redness, numbness (cryolipolysis) or warmth; most people return to normal activities"],
        ["2–4 weeks", "Early changes may start"],
        ["1–3 months", "Most visible change for cryolipolysis; RF and cavitation build over the course"],
        ["After treatment", "Results last if weight stays stable; weight gain can change the shape of treated areas"],
      ],
    },
    {
      type: "grid",
      kicker: "Risks",
      title: "Risks and Side Effects",
      cols: 2,
      items: [
        "Common and temporary: redness, swelling, bruising, tenderness, tingling or numbness lasting days to weeks",
        "Radiofrequency: rarely, burns or blisters",
        "Cryolipolysis: rarely, paradoxical adipose hyperplasia, where the treated area slowly becomes larger and firmer weeks to months later; reported in about 0.05–0.4% of treatments in one large review and may need surgery to correct",
        "Uneven results or contour irregularity",
      ],
    },
    {
      type: "callout",
      kicker: "Liposuction",
      title: "Body Contouring vs Liposuction",
      text: "Liposuction is surgery that removes more fat in one procedure, with a recovery period and surgical risks. Non-surgical contouring removes less fat, gradually, with little downtime. If you want a larger change, the doctor will discuss a surgical opinion.",
    },
    {
      // Roles are split on this treatment; confirm from the doctors' questionnaires. Link names once profiles are live.
      type: "grid",
      kicker: "Care team",
      title: "Who Will Treat You",
      cols: 2,
      items: [
        "Dr. Abinaya RM, Dermatologist – assesses whether your fat is suitable for non-surgical treatment, checks for conditions that rule it out, and plans the technology and sessions.",
        "Dr. Akshayaa JC, Clinical Cosmetologist – performs the device sessions and tracks your progress. [confirm from questionnaire]",
      ],
    },
  ],
  related: ["Lipolysis Treatment", "Double Chin Reduction", "RF Skin Tightening"],
  faqTitle: "Frequently Asked Questions About Body Contouring",
  faqs: [
    { q: "Is body contouring a weight-loss treatment?", a: "No. It reduces small areas of stubborn fat but does not lower overall body weight. It works best for people already close to a healthy weight." },
    { q: "Which is better: cryolipolysis, radiofrequency or cavitation?", a: "Cryolipolysis has the most research for reducing a defined fat bulge. RF can also firm skin, and cavitation is used as a gentler course. The right choice depends on the area and your goals." },
    { q: "How many body contouring sessions will I need?", a: "Cryolipolysis often needs one or two sessions per area, while RF and cavitation are done as a course. The doctor plans the number after assessing the area." },
    { q: "When will I see body contouring results?", a: "Changes appear gradually, with most visible change around one to three months after cryolipolysis or after completing an RF or cavitation course." },
    { q: "Can the fat come back after body contouring?", a: "Treated fat cells are removed, but remaining fat cells can grow with weight gain. Keeping a stable weight protects the result." },
    { q: "Does body contouring help cellulite?", a: "Some RF devices can improve the look of cellulite slightly, but body contouring is mainly for fat bulges. Results on cellulite are limited." },
  ],
  cta: {
    title: "Book a Body Contouring Consultation in Ambattur",
    text: "The doctor will check whether your concern is pinchable fat, loose skin or weight, explain which technology suits you and what result is realistic.",
  },
};
