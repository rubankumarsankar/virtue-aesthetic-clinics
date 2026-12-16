import type { ServiceDetail } from "./types";

/**
 * Skin Rejuvenation & Aesthetics service pages, keyed by URL slug.
 * No before-and-after photos or patient testimonials on these pages (NMC Guidelines on Ethical Advertising).
 */
export const rejuvenationDetails: Record<string, ServiceDetail> = {
  "dermal-fillers": {
    meta: {
      title: "Dermal Fillers in Ambattur | Lips, Cheeks & Under-Eyes",
      description: "Thin lips, hollow cheeks or tired under-eyes? Learn how hyaluronic acid fillers work, how long they last and the risks, with a doctor in Ambattur.",
    },
    schema: { name: "Hyaluronic acid dermal filler injection", procedureType: "PercutaneousProcedure" },
    hero: {
      kicker: "Understand Dermal Fillers",
      words: [["Dermal"], ["Fillers", true], ["in"], ["Ambattur"]],
      lead: "Learn where fillers are used, how long they last and the risks to discuss.",
      bookLabel: "Book a Filler Consultation",
      badge: "Lips, Cheeks & Under-Eyes",
    },
    quick: {
      title: "Dermal Fillers at a Glance",
      text: "Dermal fillers are gels, usually made of hyaluronic acid, injected to restore volume or shape in areas such as the lips, cheeks, chin, jawline and under-eye hollows. Results are visible straight away and typically last from about 6 months to over a year, depending on the area and product. Hyaluronic acid fillers can be dissolved with an enzyme called hyaluronidase if needed. Fillers are medical devices and should only be injected by a trained doctor.",
      points: [
        "Results are immediate; swelling settles in 1–2 weeks",
        "Typically last 6–18 months depending on area and product",
        "Common side effects: swelling, bruising, tenderness",
        "Rare but serious: blocked blood vessel, which needs urgent treatment",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Areas",
        title: "Where Fillers Are Used",
        headers: ["Area", "Used for", "Typical duration"],
        rows: [
          ["Lips", "Shape, definition, mild volume", "About 6–12 months"],
          ["Cheeks", "Restoring lost volume", "About 12–18 months"],
          ["Under-eye hollows", "Shadowing from hollowness (not pigment)", "About 9–12 months"],
          ["Chin and jawline", "Profile and definition", "About 12–18 months"],
          ["Areas offered", "[Clinic to confirm areas and filler brands]", "—"],
        ],
        note: "Under-eye fillers help hollowness, not dark circles caused by pigment. Pigment needs a different treatment.",
      },
      {
        type: "callout",
        kicker: "Procedure",
        title: "What Happens During Treatment",
        text: "Numbing cream is applied, or the filler contains a local anaesthetic. The filler is injected with a fine needle or a blunt cannula, and the area is shaped. Treatment usually takes 30–45 minutes. Fillers are given by a doctor: Dr. Abinaya RM [confirm injector].",
      },
      {
        type: "timeline",
        kicker: "Safety",
        title: "Risks You Should Know About",
        steps: [
          { title: "Common and Temporary", text: "Swelling, bruising, redness, tenderness and small lumps, usually settling within 1–2 weeks." },
          {
            title: "Blocked Blood Vessel (Vascular Occlusion)",
            text: "Rarely, filler can enter or press on a blood vessel and reduce blood flow to the skin. Warning signs include severe pain, skin turning white, grey or blue, or changes in vision. This is an emergency: hyaluronic acid filler is dissolved with hyaluronidase straight away. Very rarely, vision loss or stroke has been reported.",
          },
          {
            title: "How Risk Is Reduced",
            text: "Knowledge of facial anatomy, slow low-pressure injection, cannulas in some areas and having hyaluronidase on site. [Confirm hyaluronidase is stocked and the clinic's emergency protocol.]",
          },
        ],
      },
      {
        type: "grid",
        kicker: "Avoid",
        title: "Who Should Not Have Fillers",
        cols: 2,
        items: [
          "Pregnancy or breastfeeding",
          "Active infection, cold sores or inflamed acne in the area",
          "A history of severe allergies or reactions to filler",
          "Recent dental work or vaccination, without discussing timing with the doctor",
        ],
      },
    ],
    related: ["Botox (Anti-Wrinkle Injections)", "Skin Boosters", "Thread Lift", "Pigmentation Treatment"],
    faqTitle: "Frequently Asked Questions About Dermal Fillers",
    faqs: [
      { q: "How long do lip fillers last?", a: "Lip fillers usually last about six to twelve months, as the lips move a lot. Duration varies with the product and your metabolism." },
      { q: "Can fillers be dissolved?", a: "Yes. Hyaluronic acid fillers can be dissolved with an enzyme called hyaluronidase, either for an unwanted result or urgently for a blocked blood vessel." },
      { q: "Do fillers help dark circles?", a: "Fillers can soften shadows caused by under-eye hollows. They do not treat dark circles caused by pigment." },
      { q: "Are dermal fillers safe?", a: "Most side effects are mild and temporary. A rare but serious risk is a blocked blood vessel, so fillers should only be injected by a trained doctor who can treat it immediately." },
      { q: "How soon can I see filler results?", a: "Results are visible straight away, but swelling can make the area look fuller for the first one to two weeks." },
    ],
    cta: {
      title: "Book a Filler Consultation in Ambattur",
      text: "The doctor will assess your face, explain which areas would benefit, the product used and the risks, and plan a natural-looking result.",
    },
  },

  "lash-enhancement": {
    meta: {
      title: "Lash Enhancement in Ambattur | Fuller-Looking Lashes",
      description: "Want fuller-looking lashes? Explore lash enhancement options in Ambattur, how long results last and the aftercare involved.",
    },
    schema: { type: "service", name: "Lash enhancement" },
    hero: {
      kicker: "Lash Enhancement, Clearly Explained",
      words: [["Lash"], ["Enhancement", true], ["in"], ["Ambattur"]],
      lead: "Learn about the service and care considerations before booking.",
      bookLabel: "Book a Lash Consultation",
      badge: "Fuller-Looking Lashes",
    },
    quick: {
      title: "Lash Enhancement at a Glance",
      text: "Lash enhancement makes your natural lashes look fuller, darker or more lifted without daily makeup. [Confirm services offered, e.g. lash lift (curls natural lashes), lash tint (darkens lashes), lash-line pigmentation (cosmetic eyeliner tattoo), or extensions.] Results vary from weeks (lift and tint) to years (lash-line pigmentation). Products used near the eye can cause irritation or allergy, so a patch test comes first.",
      points: [
        "Lash lift and tint usually last about 4–8 weeks",
        "A patch test is done for tints and adhesives",
        "Avoid water and steam on lashes for 24 hours after a lift or tint",
        "Not done with eye infections or very sensitive eyes",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Services",
        title: "Lash Services and How Long They Last",
        headers: ["Service", "What it does", "How long it lasts"],
        rows: [
          ["Lash lift", "Curls and lifts natural lashes", "About 6–8 weeks"],
          ["Lash tint", "Darkens lashes", "About 4–6 weeks"],
          ["Lash-line pigmentation", "Cosmetic tattoo along the lash line for a fuller look", "Long-lasting; touch-ups needed"],
          ["Offered at the clinic", "[confirm]", "—"],
        ],
      },
      {
        type: "grid",
        kicker: "Safety",
        title: "Eye Safety and Who Should Avoid It",
        cols: 2,
        items: [
          "Possible effects: eye irritation, redness, allergic reaction to dyes or glues, or lash breakage",
          "Avoid with an eye infection, inflamed eyelids, recent eye surgery or very sensitive eyes",
          "Tell us if you have reacted to hair dye before",
          "See a doctor promptly for eye pain, blurred vision or swelling",
        ],
      },
      {
        type: "grid",
        kicker: "Care team",
        title: "Who Will Treat You",
        cols: 2,
        items: [
          "[Name], Certified Permanent Makeup Nurse – performs lash services [confirm who performs lash lift and tint]. [certification body and year]",
          "Dr. Abinaya RM, Dermatologist – checks the eyelid skin first if you have eczema or sensitivity.",
        ],
      },
    ],
    related: ["Brow Enhancement"],
    faqTitle: "Frequently Asked Questions About Lash Enhancement",
    faqs: [
      { q: "How long does a lash lift last?", a: "A lash lift usually lasts about six to eight weeks, until your natural lashes shed and regrow." },
      { q: "Can lash tint cause an allergy?", a: "Yes, some people react to lash dyes. A patch test is done before the first tint to check your skin." },
      { q: "Can I wear mascara after a lash lift?", a: "Wait about 24 hours, then use a gentle mascara. Avoid waterproof mascara, which is harder to remove." },
    ],
    cta: {
      title: "Book a Lash Consultation in Ambattur",
      text: "Tell us the look you want. A patch test and a quick eyelid check come first so the treatment suits you.",
    },
  },

  /**
   * HIGH YMYL RISK (page brief): written as an evidence-and-safety page, not a promotional one.
   * Kept out of search (noindex, no sitemap entry), with no MedicalProcedure or FAQPage markup,
   * until the dermatologist and the clinic's legal adviser sign it off. Then remove `noindex` and `faq: false`.
   */
  "iv-glutathione": {
    meta: {
      title: "IV Glutathione in Ambattur | Evidence, Risks & Screening",
      description: "Considering an IV glutathione drip? Read the evidence, risks and medical screening involved before deciding, from a dermatology clinic in Ambattur.",
      noindex: true,
    },
    schema: { type: "none", faq: false },
    hero: {
      kicker: "Know the Facts About IV Glutathione",
      words: [["IV"], ["Glutathione"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "Understand the evidence, risks and medical screening before considering a drip.",
      bookLabel: "Book a Medical Consultation",
      badge: "Evidence, Risks & Screening",
    },
    quick: {
      title: "IV Glutathione: The Facts",
      text: "Glutathione is an antioxidant the body makes naturally. IV glutathione is widely promoted for skin lightening and glow, but the evidence for this is weak: published support for IV use rests on very limited, poorly designed studies, and long-term safety data are lacking. Reported risks include allergic reactions, liver and kidney effects and, rarely, severe skin reactions. Some regulators, such as the Philippine FDA, have warned against its use for skin lightening.",
      points: [
        "Not a proven treatment for skin lightening or pigmentation",
        "Risks include anaphylaxis, liver or kidney effects and rare severe skin reactions",
        "Only given by a doctor after medical screening and written consent",
        "Proven treatments exist for pigmentation and melasma",
      ],
    },
    blocks: [
      {
        type: "grid",
        kicker: "Evidence",
        title: "What the Evidence Shows",
        cols: 2,
        items: [
          "Clinical evidence for IV glutathione in skin lightening is limited to very few studies with weak design",
          "Results reported with oral or topical forms are modest and variable",
          "Dosing has not been standardised, and long-term safety is unknown",
          "Dermatology experts in India have called for evidence-based guidelines and regulation",
        ],
      },
      {
        type: "table",
        side: true,
        kicker: "Risks",
        title: "Risks and Side Effects",
        headers: ["Risk", "What it means"],
        rows: [
          ["Allergic reaction", "From rash to, rarely, anaphylaxis (a severe allergic reaction)"],
          ["Liver and kidney effects", "Reported in some cases"],
          ["Severe skin reactions", "Rare reports of Stevens–Johnson syndrome and toxic epidermal necrolysis"],
          ["Injection risks", "Pain, bruising, vein irritation or infection at the drip site"],
          ["Unknown long-term effects", "Especially with repeated drips"],
        ],
      },
      {
        type: "callout",
        kicker: "Screening",
        title: "Screening Before Any IV Treatment",
        text: "If IV glutathione is considered for a medical reason, the doctor first reviews your medical history, allergies, medicines, pregnancy status and liver and kidney health, explains the evidence and risks, and takes written consent. [Doctor to confirm the indications for which it is offered, the screening tests and the emergency protocol.] IV treatments are given by a doctor: Dr. Abinaya RM [confirm injector].",
      },
      {
        type: "grid",
        kicker: "Avoid",
        title: "Who Should Not Have IV Glutathione",
        cols: 2,
        items: [
          "Pregnancy or breastfeeding",
          "Asthma or a history of severe allergic reactions",
          "Liver or kidney disease",
          "Anyone seeking it only to change their natural skin colour",
        ],
      },
      {
        type: "callout",
        kicker: "Alternatives",
        title: "Proven Options for Pigmentation and Uneven Tone",
        text: "Dark spots, melasma and tan respond to treatments with stronger evidence: sun protection, prescription creams, peels and selected lasers. See Pigmentation Treatment, Melasma Treatment and Tan Removal.",
        links: { "Pigmentation Treatment": "Pigmentation Treatment", "Melasma Treatment": "Melasma Treatment", "Tan Removal": "Tan Removal" },
      },
    ],
    related: ["Pigmentation Treatment", "Melasma Treatment", "Tan Removal"],
    faqTitle: "Frequently Asked Questions About IV Glutathione",
    faqs: [
      { q: "Does IV glutathione lighten skin permanently?", a: "No. There is no reliable evidence that IV glutathione permanently lightens skin, and any change reported tends to fade when it is stopped." },
      { q: "Is IV glutathione safe?", a: "Its long-term safety is not established. Reported risks include allergic reactions, liver and kidney effects and rare severe skin reactions, which is why screening and consent are required." },
      { q: "Is oral glutathione better than IV?", a: "Oral glutathione has shown modest, variable effects in some studies with fewer reported side effects, but evidence is still limited. Discuss any supplement with a doctor." },
      { q: "Why does the clinic not offer glutathione for skin whitening?", a: "Because the evidence does not support it and the risks are real. The clinic focuses on proven treatments for pigmentation and uneven tone." },
    ],
    cta: {
      title: "Book a Medical Consultation",
      text: "If you are worried about pigmentation or uneven tone, a dermatologist can find the cause and explain proven options, as well as the facts about IV glutathione.",
    },
  },

  "lip-pigmentation": {
    meta: {
      title: "Lip Pigmentation Treatment in Ambattur | Dark Lips Care",
      description: "Dark or uneven lips? Find out what may be causing it and the medical and cosmetic options for lip pigmentation in Ambattur.",
    },
    schema: { type: "condition", name: "Lip hyperpigmentation" },
    hero: {
      kicker: "Understand Lip Pigmentation Options",
      words: [["Lip"], ["Pigmentation"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "Explore the procedure and realistic expectations for your lip tone goals.",
      bookLabel: "Book a Lip Consultation",
      badge: "Dark Lips Care",
    },
    quick: {
      title: "Lip Pigmentation at a Glance",
      text: "Dark or uneven lips can be caused by genetics, sun exposure, smoking, frequent lip licking, allergy to lip products or toothpaste, and some medical conditions or medicines. Treatment starts by finding the cause. Medical options include removing triggers, prescription creams, gentle peels or laser. Cosmetic lip neutralisation or lip blush uses pigment to even out lip colour, which changes appearance but does not treat the cause.",
      points: [
        "A new dark spot on the lip should be checked by a doctor",
        "Removing triggers (smoking, irritating products) helps",
        "Medical treatment takes weeks to months",
        "Cosmetic lip pigmentation lasts about 1–3 years and needs touch-ups",
      ],
    },
    blocks: [
      {
        type: "table",
        side: true,
        kicker: "Causes",
        title: "What Causes Dark Lips",
        headers: ["Cause", "Clue"],
        rows: [
          ["Genetics", "Natural, even darkness often present since youth"],
          ["Sun exposure", "Darker lower lip; worse after outdoor time"],
          ["Smoking", "Darkening, often with gum pigmentation"],
          ["Allergy or irritation", "Dryness, itching or darkening linked to lipstick, toothpaste or lip licking"],
          ["Medicines or medical conditions", "New, spreading or patchy pigment; needs a doctor's check"],
        ],
      },
      {
        type: "table",
        side: true,
        kicker: "Two routes",
        title: "Medical and Cosmetic Options",
        headers: ["Medical treatment", "Cosmetic lip pigmentation"],
        rows: [
          ["Finds and treats the cause", "Evens out colour with pigment (neutralisation or lip blush)"],
          ["Creams, gentle peels or laser chosen by the doctor", "Performed by a certified nurse [confirm technique]"],
          ["Results over weeks to months; triggers must be avoided", "Results after healing; touch-ups needed"],
          ["Suits pigment from sun, smoking or irritation", "Suits stable, natural lip darkness after the cause is checked"],
        ],
        links: { laser: "Pico Laser Treatment" },
      },
      {
        type: "grid",
        kicker: "Risks",
        title: "Risks and Aftercare for Lip Pigmentation",
        cols: 2,
        items: [
          "Swelling and tenderness for a few days; lips look darker before they soften",
          "Cold sore flare: an antiviral may be advised if you get cold sores",
          "Allergic reaction, infection or uneven colour, which may need correction",
          "Keep lips moisturised and avoid hot, spicy food and sun for the first week",
        ],
      },
      {
        type: "grid",
        kicker: "Care team",
        title: "Who Will Treat You",
        cols: 2,
        items: [
          "Dr. Abinaya RM, Dermatologist – finds the cause of dark lips and decides whether medical treatment, cosmetic pigmentation or both suit you.",
          "[Name], Certified Permanent Makeup Nurse – performs cosmetic lip neutralisation or lip blush. [certification body and year]",
        ],
      },
    ],
    related: ["Pigmentation Treatment", "Pico Laser Treatment", "Brow Enhancement"],
    faqTitle: "Frequently Asked Questions About Lip Pigmentation",
    faqs: [
      { q: "Can dark lips be made lighter permanently?", a: "Not permanently. Medical treatment can improve pigment from sun, smoking or irritation if triggers are avoided. Cosmetic pigmentation lasts one to three years." },
      { q: "What is lip neutralisation?", a: "It is a cosmetic tattoo that places a warm-toned pigment in the lips to counter dark or bluish tones and even out the colour." },
      { q: "Is lip pigmentation safe?", a: "It is generally safe with sterile tools and quality pigments, but risks include cold sore flares, allergy and infection. Your lips are checked first." },
      { q: "When should I see a doctor about dark lips?", a: "See a doctor if a new dark spot appears, pigment spreads quickly, or your lips change colour along with other symptoms." },
    ],
    cta: {
      title: "Book a Lip Consultation in Ambattur",
      text: "The cause of your lip pigmentation is checked first. You will then hear the medical and cosmetic options that suit you, and what each can achieve.",
    },
  },

  "pre-bridal-treatment": {
    meta: {
      title: "Pre-Bridal Skin Treatment in Ambattur | Wedding Timeline",
      description: "Wedding coming up? Plan pre-bridal skin and hair treatments in Ambattur with a doctor-led timeline for brides, grooms and family.",
    },
    schema: { type: "service", name: "Pre-wedding skin and hair treatment plan" },
    hero: {
      kicker: "Plan Your Skin for the Big Day",
      words: [["Pre-Bridal"], ["&"], ["Pre-Wedding"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "A doctor-led treatment timeline for brides, grooms and family.",
      bookLabel: "Plan My Pre-Wedding Treatments",
      badge: "Wedding Timeline",
    },
    quick: {
      title: "Pre-Wedding Treatment at a Glance",
      text: "The best pre-wedding results come from starting early. Three to six months ahead allows time to treat acne, pigmentation or hair fall and to fit in treatments that need recovery. The final month is for gentle maintenance, and the final week is for nothing new. A doctor-led plan is built around your wedding date, skin and budget, for brides, grooms and family.",
      points: [
        "Start 3–6 months ahead for concerns such as acne, pigmentation or hair fall",
        "Finish peels and lasers at least 2–4 weeks before",
        "No new treatments in the final week",
        "Plans are available for grooms and family",
      ],
    },
    blocks: [
      {
        type: "table",
        side: true,
        kicker: "Timeline",
        title: "Your Pre-Wedding Timeline",
        headers: ["When", "What to focus on"],
        rows: [
          ["6 months or more", "Treat medical concerns: acne, pigmentation, melasma, hair fall. Start laser hair removal if wanted (it needs several sessions)"],
          ["3 months", "Series treatments: peels, skin boosters, PRP; trial any facial you plan for the final weeks"],
          ["1–2 months", "Final peel or laser session (allow healing); anti-wrinkle injections if planned (full effect in about 2 weeks)"],
          ["Final 2–4 weeks", "Gentle facials, hydration and maintenance only"],
          ["Final week", "Nothing new: no first-time peels, lasers, injectables or waxing on the face"],
        ],
        links: {
          acne: "Acne Treatment",
          pigmentation: "Pigmentation Treatment",
          melasma: "Melasma Treatment",
          "hair fall": "Hair Fall & Hair Loss Treatment",
          "laser hair removal": "Laser Hair Removal",
          peels: "Chemical Peel Treatment",
          "skin boosters": "Skin Boosters",
          PRP: "PRP Facial Treatment",
          "anti-wrinkle injections": "Botox (Anti-Wrinkle Injections)",
        },
      },
      {
        type: "callout",
        kicker: "Grooms and family",
        title: "For Grooms and Family",
        text: "Grooms often focus on acne, beard-line irritation, dark circles, tan and hair fall. Family members can plan around the same date. The timeline above applies to everyone.",
      },
      {
        type: "callout",
        kicker: "Package",
        title: "How Your Plan Is Put Together",
        text: "At the first visit, the doctor checks your skin and hair, notes your wedding date and any events before it, and builds a written plan with treatments, dates and costs.",
      },
      {
        type: "grid",
        kicker: "Care team",
        title: "Who Will Treat You",
        cols: 2,
        items: [
          "Dr. Abinaya RM, Dermatologist – assesses your skin and hair, treats medical concerns and plans the timeline.",
          "Dr. Akshayaa JC, Clinical Cosmetologist – performs facials, peels and other cosmetic sessions in your plan. [confirm from questionnaire]",
        ],
      },
    ],
    related: [
      "Acne Treatment",
      "Pigmentation Treatment",
      "Hair Fall & Hair Loss Treatment",
      "Laser Hair Removal",
      "Chemical Peel Treatment",
      "Skin Boosters",
      "Botox (Anti-Wrinkle Injections)",
      "Celebrity Facial (ZO Medical-Grade)",
    ],
    faqTitle: "Frequently Asked Questions About Pre-Bridal Treatment",
    faqs: [
      { q: "When should I start pre-bridal treatments?", a: "Ideally three to six months before the wedding, or earlier if you have acne, pigmentation or hair fall. Even one month allows a useful plan of gentle treatments." },
      { q: "Should I try a new facial or peel just before my wedding?", a: "No. Try any new treatment at least a few weeks earlier, so you know how your skin reacts. Keep the final week free of new treatments." },
      { q: "When should I have Botox before my wedding?", a: "About four to six weeks before, so the full effect has settled and any adjustment can be made." },
      { q: "Do you have pre-wedding plans for grooms?", a: "Yes. Grooms can follow the same timeline for skin, beard-line and hair concerns." },
    ],
    cta: {
      title: "Plan Your Pre-Wedding Treatments",
      text: "Share your wedding date. The doctor will build a written timeline that fits your skin, hair and budget, with nothing risky close to the day.",
    },
  },

  "prp-facial": {
    meta: {
      title: "PRP Facial in Ambattur | How It Works, Results & Safety",
      description: "Curious about the vampire facial? Learn how a PRP facial works, what it may do for texture and glow, sessions and side effects, in Ambattur.",
    },
    schema: { type: "procedure", name: "Platelet-rich plasma facial", alternateName: "Vampire facial" },
    hero: {
      kicker: "Explore PRP for Facial Skin Concerns",
      words: [["PRP"], ["Facial"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "Understand the procedure and whether it is suitable for your skin.",
      bookLabel: "Book a PRP Facial Consultation",
      badge: "How It Works, Results & Safety",
    },
    quick: {
      title: "PRP Facial at a Glance",
      text: "A PRP facial uses platelet-rich plasma from a small sample of your own blood. The plasma is applied during microneedling or injected into the skin to support collagen. Reviews of studies show a modest, at least temporary improvement in texture and fine lines, with texture the most consistent result. How long results last is not well established.",
      points: [
        "Usually a course of about 3 sessions, 4–6 weeks apart",
        "Redness and swelling for 1–3 days; bruising possible",
        "Evidence is promising but limited",
        "Done by a doctor under sterile conditions",
      ],
    },
    blocks: [
      {
        type: "table",
        side: true,
        kicker: "Process",
        title: "How a PRP Facial Is Done",
        text: "PRP injections and microneedling are given by a doctor: Dr. Abinaya RM [confirm injector].",
        headers: ["Step", "What happens"],
        rows: [
          ["1. Blood sample", "A small amount of blood is taken from your arm"],
          ["2. Preparation", "The blood is spun to separate platelet-rich plasma [confirm kit]"],
          ["3. Numbing", "Numbing cream is applied to the face"],
          ["4. Application", "PRP is applied with microneedling or fine injections [confirm method]"],
        ],
      },
      {
        type: "grid",
        cols: 2,
        kicker: "Evidence",
        title: "What PRP Can Do for Your Skin",
        items: [
          "Most consistent: smoother skin texture",
          "Possible: softer fine lines, including around the eyes, and slight improvement in dullness",
          "Not a treatment for deep wrinkles, sagging or volume loss",
          "More high-quality studies are needed, and results vary between people",
        ],
      },
      {
        type: "grid",
        kicker: "Avoid",
        title: "Who Should Not Have a PRP Facial",
        items: [
          "Blood or platelet disorders, or blood-thinning medicines [doctor to confirm]",
          "Active skin infection, cold sores or inflamed acne on the face",
          "Pregnancy, or certain medical conditions such as active cancer treatment",
        ],
      },
    ],
    related: ["PRP Hair Treatment", "RF Microneedling (MNRF)", "Skin Boosters"],
    faqTitle: "Frequently Asked Questions About PRP Facials",
    faqs: [
      { q: "Is a PRP facial the same as a vampire facial?", a: 'Yes. "Vampire facial" is a popular name for a PRP facial, where your own platelet-rich plasma is applied with microneedling.' },
      { q: "How many PRP facial sessions do I need?", a: "A course of about three sessions, four to six weeks apart, is common, followed by occasional maintenance." },
      { q: "What is the downtime after a PRP facial?", a: "Redness and mild swelling usually last one to three days. Small bruises can take a few days longer to fade." },
      { q: "When will I see results from a PRP facial?", a: "Skin may look fresher within a week or two, but changes in texture develop over the following weeks and months." },
    ],
    cta: {
      title: "Book a PRP Facial Consultation in Ambattur",
      text: "The doctor will check whether PRP suits your skin and health, explain what it may and may not achieve, and plan your sessions.",
    },
  },

  "skin-boosters": {
    meta: {
      title: "Skin Boosters in Ambattur | Hydration, Texture & Glow",
      description: "Dehydrated, dull or crepey skin? Learn how skin boosters, mesotherapy and exosome options work and how they differ from fillers, in Ambattur.",
    },
    schema: { type: "procedure", name: "Skin booster injection" },
    hero: {
      kicker: "Understand Skin Booster Injections",
      words: [["Skin"], ["Boosters", true], ["in"], ["Ambattur"]],
      lead: "Learn how boosters hydrate and improve skin quality, and who they may suit.",
      bookLabel: "Ask About Skin Boosters",
      badge: "Hydration, Texture & Glow",
    },
    quick: {
      title: "Skin Boosters at a Glance",
      text: "Skin boosters are fine injections that spread a light hydrating substance through the skin to improve hydration, texture and glow. The most studied are hyaluronic acid (HA) boosters. Mesotherapy delivers a prepared solution of vitamins, amino acids or other actives, and exosome treatments are newer with less evidence. Boosters improve skin quality; they do not add volume like fillers.",
      points: [
        "Usually a course of 2–3 sessions about 3–4 weeks apart",
        "Small bumps and redness for 1–2 days",
        "HA booster evidence is promising; large trials are still needed",
        "Exosome products: no exosome product is FDA-approved in the US",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Comparison",
        title: "HA Boosters vs Mesotherapy vs Exosomes",
        headers: ["", "HA skin boosters", "Facial mesotherapy", "Exosome treatments"],
        rows: [
          ["What is used", "Light hyaluronic acid gel [brand]", "Prepared solution [products]", "Exosome product [source and product]"],
          ["Main aim", "Hydration, fine crepiness, glow", "Dullness, texture", "Skin quality (emerging)"],
          ["Evidence", "Most studied of the three", "Limited; formulas vary", "Early; few controlled studies"],
          ["How given", "Micro-injections", "Micro-injections or microneedling", "Microneedling or injections"],
        ],
      },
      {
        type: "panel",
        kicker: "Suitability",
        title: "Who May Suit Skin Boosters",
        items: [
          "Dehydrated or dull skin",
          "Fine crepey lines on the face, neck or hands",
          "People who want better skin quality without changing facial shape",
        ],
        note: "Not suitable during pregnancy, with active infection or inflamed acne in the area, or with a history of reaction to the product.",
      },
      {
        type: "timeline",
        kicker: "Course",
        title: "Course, Results and Side Effects",
        steps: [
          { title: "Course", text: "Usually 2–3 sessions about 3–4 weeks apart, then maintenance every 6–12 months. [Doctor to confirm per product.] Injections are given by a doctor: Dr. Abinaya RM [confirm injector]." },
          { title: "Results", text: "Skin often feels more hydrated within a few weeks; texture improves gradually over the course." },
          { title: "Side Effects", text: "Small bumps, redness, bruising or tenderness at injection points for one to two days; rarely, lumps or infection." },
        ],
      },
      {
        type: "grid",
        kicker: "Questions",
        title: "Questions to Ask Before Treatment",
        items: [
          "Which product is being used, and who makes it?",
          "Is it registered for this use in India?",
          "How many sessions will I need, and how will results be judged?",
        ],
      },
    ],
    related: ["Dermal Fillers", "Hair Boosters (Mesotherapy & Exosomes)", "PRP Facial Treatment"],
    faqTitle: "Frequently Asked Questions About Skin Boosters",
    faqs: [
      { q: "How long do skin booster results last?", a: "Results usually last about six months, sometimes longer, depending on the product. Maintenance sessions keep the effect." },
      { q: "Do skin boosters change the shape of my face?", a: "No. Boosters are spread thinly through the skin to improve quality and hydration. Fillers are used to add volume or change shape." },
      { q: "Are exosome facials approved?", a: "Exosome treatments are new. In the United States, the FDA has stated that no exosome product is approved. Ask which product is used and its status in India." },
      { q: "Are skin boosters painful?", a: "Most people feel small pinpricks. Numbing cream is used, and soreness usually settles within a day." },
    ],
    cta: {
      title: "Ask About Skin Boosters in Ambattur",
      text: "Not sure whether a booster, mesotherapy or another treatment suits your skin? The doctor will assess your skin and explain the evidence for each option.",
    },
  },

  "skin-tightening-lifting": {
    meta: {
      title: "Skin Tightening & Lifting in Ambattur | Non-Surgical Options",
      description: "Loose or sagging skin? Compare non-surgical tightening and lifting options such as HIFU, RF and threads, and realistic results, in Ambattur.",
    },
    schema: { type: "condition", name: "Skin laxity" },
    hero: {
      kicker: "Explore Skin Tightening & Lifting",
      words: [["Skin"], ["Tightening"], ["&"], ["Lifting"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "Understand available technologies, suitability and realistic expectations.",
      bookLabel: "Book a Skin Laxity Assessment",
      badge: "Non-Surgical Options",
    },
    quick: {
      title: "Skin Tightening & Lifting at a Glance",
      text: "Non-surgical tightening and lifting can firm mild to moderate loose skin. Energy treatments such as HIFU and radiofrequency heat deeper layers to build collagen gradually, while a thread lift gives an immediate, mild lift. Results are modest compared with a surgical facelift, and advanced sagging is best assessed for surgery.",
      points: [
        "Mild to moderate sagging responds best",
        "Energy treatments work gradually over 2–3 months",
        "Thread lifts give an immediate but milder lift",
        "All non-surgical results fade and need maintenance",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Grading",
        title: "Which Option for Your Degree of Sagging",
        headers: ["Degree of sagging", "Options usually considered", "Read more"],
        rows: [
          ["Mild: early softening of the jawline, crepey skin", "RF skin tightening, HIFU, skin boosters", "RF Skin Tightening · HIFU"],
          ["Moderate: visible jowls, lower-face heaviness", "HIFU, thread lift, sometimes with fillers", "HIFU · Thread Lift"],
          ["Advanced: loose folds, heavy neck skin", "Surgical opinion (facelift or neck lift)", "Referral discussed at consultation"],
        ],
        links: {
          "RF skin tightening": "RF Skin Tightening",
          "skin boosters": "Skin Boosters",
          "RF Skin Tightening": "RF Skin Tightening",
          HIFU: "HIFU Treatment",
          "Thread Lift": "Thread Lift",
        },
      },
      {
        type: "callout",
        kicker: "Combined plans",
        title: "Combining Treatments",
        text: "Sagging often comes with volume loss and skin-quality changes. A plan may combine tightening with fillers for volume and boosters for skin quality, spaced so swelling and healing do not overlap.",
        links: { fillers: "Dermal Fillers", boosters: "Skin Boosters" },
      },
      {
        type: "callout",
        kicker: "Surgery",
        title: "When Surgery Is the Better Choice",
        text: "If sagging is advanced, non-surgical options give limited change and repeated treatments add cost. The doctor will tell you honestly if a surgical opinion would serve you better.",
      },
    ],
    related: ["HIFU Treatment", "RF Skin Tightening", "Thread Lift", "Dermal Fillers", "Skin Boosters"],
    faqTitle: "Frequently Asked Questions About Skin Tightening and Lifting",
    faqs: [
      { q: "Which is the best non-surgical option for sagging skin?", a: "It depends on how much sagging you have. Mild sagging often suits RF or HIFU, moderate sagging may suit HIFU or threads, and advanced sagging may need surgery." },
      { q: "How long do non-surgical tightening results last?", a: "HIFU and thread lift results commonly last around a year; RF results need maintenance sessions. All fade gradually with ageing." },
      { q: "Can I tighten skin on my neck and body?", a: "Many devices can treat the neck, and some treat body areas such as the abdomen or arms. The doctor will confirm which areas suit your skin." },
    ],
    cta: {
      title: "Book a Skin Laxity Assessment in Ambattur",
      text: "The doctor will grade your skin laxity, explain which option suits you and what result is realistic, and tell you honestly if surgery would serve you better.",
    },
  },

  "thread-lift": {
    meta: {
      title: "Thread Lift in Ambattur | Non-Surgical Lift for Mild Sagging",
      description: "Mild sagging on the face or neck? Learn how a thread lift works, recovery, how long results last and how it compares with a facelift, in Ambattur.",
    },
    schema: { type: "procedure", name: "Thread lift" },
    hero: {
      kicker: "Understand Thread Lift Treatment",
      words: [["Thread"], ["Lift", true], ["in"], ["Ambattur"]],
      lead: "Learn how dissolvable threads lift and support sagging skin, and their limits.",
      bookLabel: "Book a Thread Lift Consultation",
      badge: "Non-Surgical Lift for Mild Sagging",
    },
    quick: {
      title: "Thread Lift at a Glance",
      text: "A thread lift places dissolvable threads under the skin with a fine needle or cannula. Barbed threads lift and reposition mildly sagging tissue, and the threads stimulate collagen as they dissolve. It suits mild sagging of the cheeks, jawline or brows. The lift is visible straight away, but long-term results vary and are not as strong as a surgical facelift.",
      points: [
        "Done under local anaesthetic in about 30–60 minutes",
        "Swelling and tenderness for about 1–2 weeks",
        "Results commonly last about 12–18 months; long-term data are limited",
        "Common issues: dimpling, irregularity or a visible thread",
      ],
    },
    blocks: [
      {
        type: "table",
        side: true,
        kicker: "Suitability",
        title: "Who a Thread Lift Suits",
        headers: ["Usually suits", "Usually not suitable"],
        rows: [
          ["Mild sagging of the cheeks, jowls or brows", "Heavy sagging or loose skin folds (surgery suits better)"],
          ["Good skin thickness", "Very thin skin or active infection"],
          ["People wanting a short recovery", "Pregnancy, bleeding disorders or a tendency to keloids"],
        ],
      },
      {
        type: "callout",
        kicker: "Thread types",
        title: "Types of Threads",
        text: "Most thread lifts use dissolvable threads made of PDO (polydioxanone), PLLA (poly-L-lactic acid) or PCL (polycaprolactone). They differ in how long they last and how much collagen they stimulate. [Clinic to confirm thread types and brands used.] Threads are given by a doctor: Dr. Abinaya RM [confirm injector].",
      },
      {
        type: "table",
        side: true,
        kicker: "Recovery",
        title: "Recovery Timeline",
        headers: ["Time", "What to expect"],
        rows: [
          ["First few days", "Swelling, tenderness, bruising and a tight feeling"],
          ["First 2 weeks", "Avoid wide mouth opening, chewing hard foods, facial massage and strenuous exercise"],
          ["2–4 weeks", "Any puckering usually settles"],
          ["Months that follow", "Threads dissolve and collagen forms; the lift gradually softens"],
        ],
      },
      {
        type: "grid",
        cols: 2,
        kicker: "Complications",
        title: "Possible Complications",
        items: [
          "Skin dimpling or puckering, contour irregularity or a thread you can see or feel",
          "Infection or a thread coming through the skin (extrusion)",
          "Temporary numbness or pain",
          "Asymmetry, which may need adjustment",
        ],
      },
    ],
    related: ["Skin Tightening & Lifting", "HIFU Treatment", "Dermal Fillers"],
    faqTitle: "Frequently Asked Questions About Thread Lifts",
    faqs: [
      { q: "How long does a thread lift last?", a: "Results commonly last about 12 to 18 months, depending on the thread type and your skin. Long-term studies are limited." },
      { q: "Is a thread lift the same as a facelift?", a: "No. A thread lift gives a milder, temporary lift with a short recovery. A surgical facelift removes and repositions skin and gives a stronger, longer-lasting result." },
      { q: "Is a thread lift painful?", a: "Local anaesthetic is used, so most people feel pressure and tugging. Tenderness for a few days afterwards is common." },
      { q: "Can thread lifts be combined with fillers or Botox?", a: "Yes. Threads lift tissue, while fillers restore volume and Botox softens expression lines. The doctor will plan the order." },
    ],
    cta: {
      title: "Book a Thread Lift Consultation in Ambattur",
      text: "The doctor will assess your degree of sagging, explain whether threads, another non-surgical option or a surgical referral would suit you best.",
    },
  },

  "anti-aging-treatments": {
    meta: {
      title: "Anti-Aging Treatments in Ambattur | Options Compared",
      description: "Fine lines, dullness or loss of firmness? Compare anti-ageing options, from peels and boosters to injectables and tightening, in Ambattur.",
    },
    schema: { type: "condition", name: "Skin ageing" },
    hero: {
      kicker: "Ageing Skin Deserves a Considered Plan",
      words: [["Anti-Aging"], ["Treatments", true], ["in"], ["Ambattur"]],
      lead: "Explore options for fine lines, texture and skin firmness.",
      bookLabel: "Book an Anti-Ageing Consultation",
      badge: "Options Compared",
    },
    quick: {
      title: "Anti-Ageing Treatments at a Glance",
      text: "Different signs of ageing need different treatments. Expression lines respond to anti-wrinkle injections, lost volume to fillers, dullness and texture to peels, boosters or lasers, and mild sagging to tightening or thread lifts. Most people do best with a layered plan built after assessment, plus daily sunscreen, which is the single most effective step against visible ageing.",
      points: [
        "Sun protection every day is the foundation",
        "Match the treatment to the sign of ageing",
        "Many plans combine two or three treatments over months",
        "Results need maintenance",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Comparison",
        title: "Which Treatment for Which Sign of Ageing",
        headers: ["Sign of ageing", "Treatments to consider", "Read more"],
        rows: [
          ["Frown lines, forehead lines, crow's feet", "Anti-wrinkle injections", "Botox (Anti-Wrinkle Injections)"],
          ["Hollow cheeks, thin lips, under-eye hollows", "Dermal fillers", "Dermal Fillers"],
          ["Dullness, dehydration, crepey skin", "Skin boosters, PRP facial, peels", "Skin Boosters · PRP Facial · Chemical Peel"],
          ["Rough texture, fine lines, sun damage", "Peels, lasers, RF microneedling", "Chemical Peel · CO2 Laser · RF Microneedling"],
          ["Mild sagging of the face or neck", "HIFU, RF, thread lift", "Skin Tightening & Lifting"],
          ["Age spots and uneven tone", "Pico laser, peels, prescription creams", "Pigmentation Treatment · Pico Laser"],
        ],
        links: {
          "Botox (Anti-Wrinkle Injections)": "Botox (Anti-Wrinkle Injections)",
          "Dermal Fillers": "Dermal Fillers",
          "Skin Boosters": "Skin Boosters",
          "PRP Facial": "PRP Facial Treatment",
          "Chemical Peel": "Chemical Peel Treatment",
          "CO2 Laser": "CO2 Laser Treatment",
          "RF Microneedling": "RF Microneedling (MNRF)",
          "Skin Tightening & Lifting": "Skin Tightening & Lifting",
          "Pigmentation Treatment": "Pigmentation Treatment",
          "Pico Laser": "Pico Laser Treatment",
        },
      },
      {
        type: "callout",
        kicker: "Layered plan",
        title: "How a Layered Plan Is Built",
        text: [
          "The doctor starts with the concern that bothers you most, then adds treatments in a sensible order, for example skin quality first, then volume or lines, then maintenance. Downtime, budget and any events are planned in.",
          "If you would like a single, structured programme, see Celebrity Age Reversal, the clinic's doctor-planned combination programme.",
        ],
        links: { "Celebrity Age Reversal": "Celebrity Age Reversal" },
      },
      {
        type: "grid",
        cols: 2,
        kicker: "Daily habits",
        title: "What You Can Do Every Day",
        items: [
          "Broad-spectrum sunscreen every morning, reapplied outdoors",
          "A gentle cleanser and moisturiser",
          "A retinoid or other active only as advised by the doctor, especially for sensitive or brown skin",
          "Not smoking, which speeds up skin ageing",
        ],
      },
    ],
    related: [
      "Botox (Anti-Wrinkle Injections)",
      "Dermal Fillers",
      "Skin Boosters",
      "PRP Facial Treatment",
      "Chemical Peel Treatment",
      "CO2 Laser Treatment",
      "RF Microneedling (MNRF)",
      "Skin Tightening & Lifting",
      "Pigmentation Treatment",
      "Pico Laser Treatment",
      "Celebrity Age Reversal",
    ],
    faqTitle: "Frequently Asked Questions About Anti-Ageing Treatments",
    faqs: [
      { q: "At what age should I start anti-ageing treatments?", a: "There is no fixed age. Daily sunscreen helps from your twenties; treatments are considered when a specific concern bothers you." },
      { q: "Which anti-ageing treatment works fastest?", a: "Fillers show results immediately and anti-wrinkle injections within about two weeks. Collagen-building treatments such as boosters, lasers and HIFU take weeks to months." },
      { q: "Can I combine anti-ageing treatments?", a: "Yes. Many plans combine treatments, such as injections for lines and boosters for skin quality. The doctor plans the order and spacing." },
      { q: "Do anti-ageing creams work?", a: "Sunscreen and prescription retinoids have the strongest evidence. Most other creams improve moisture rather than reversing lines." },
    ],
    cta: {
      title: "Book an Anti-Ageing Consultation in Ambattur",
      text: "Tell us what bothers you most. The doctor will assess your skin and suggest a plan that fits your concerns, downtime and budget.",
    },
  },

  "celebrity-age-reversal": {
    meta: {
      title: "Celebrity Age Reversal Treatment in Ambattur",
      description: "Explore our celebrity age reversal programme in Ambattur: a doctor-planned combination of treatments for visible signs of ageing. Results vary.",
    },
    schema: { type: "service", name: "Celebrity Age Reversal", serviceType: "Combined anti-ageing treatment programme" },
    hero: {
      kicker: "A Doctor-Planned Age Reversal Programme",
      words: [["Celebrity"], ["Age"], ["Reversal"], ["Treatment", true], ["in"], ["Ambattur"]],
      lead: "Combined treatments for visible signs of ageing, planned after assessment.",
      bookLabel: "Book a Programme Consultation",
      badge: "Assessed by a doctor first",
    },
    quick: {
      title: "Celebrity Age Reversal at a Glance",
      text: 'Celebrity Age Reversal is Virtue\'s doctor-planned programme that combines several treatments to improve visible signs of ageing, such as lines, dullness, volume loss and mild sagging. It does not reverse the ageing process, and "celebrity" is the programme name, not an endorsement. Each plan is built after assessment, runs over a few months and needs maintenance.',
      points: [
        "Runs over about [confirm, e.g. 3–6 months]",
        "Combines skin-quality, volume and firming treatments",
        "Results build gradually; maintenance keeps them",
        "Not a surgical procedure",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Phases",
        title: "How the Programme Works",
        headers: ["Phase", "Focus", "Treatments that may be used"],
        rows: [
          ["1. Assessment", "Your concerns, skin type and goals", "Consultation and photos for your record"],
          ["2. Skin quality", "Texture, dullness, hydration", "Peels, skin boosters, PRP facial"],
          ["3. Lines and volume", "Expression lines, hollows", "Anti-wrinkle injections, fillers"],
          ["4. Firmness", "Mild sagging", "HIFU, RF, thread lift"],
          ["5. Maintenance", "Keeping results", "Planned review visits"],
          ["Components at the clinic", "[Clinic to confirm the fixed components, sessions and any options]", "—"],
        ],
        links: {
          Peels: "Chemical Peel Treatment",
          "skin boosters": "Skin Boosters",
          "PRP facial": "PRP Facial Treatment",
          "Anti-wrinkle injections": "Botox (Anti-Wrinkle Injections)",
          fillers: "Dermal Fillers",
          HIFU: "HIFU Treatment",
          RF: "RF Skin Tightening",
          "thread lift": "Thread Lift",
        },
      },
      {
        type: "table",
        side: true,
        kicker: "Suitability",
        title: "Who the Programme Suits",
        headers: ["Usually suits", "May not suit"],
        rows: [
          ["Several mild to moderate signs of ageing", "One single concern (a single treatment may suit better)"],
          ["People who prefer one structured plan", "Advanced sagging that needs a surgical opinion"],
          ["Those able to attend sessions over a few months", "Pregnancy or conditions that rule out injectables"],
        ],
        links: { "a single treatment": "Anti-Aging Treatments" },
      },
      {
        type: "callout",
        kicker: "Expectations",
        title: "What to Expect",
        text: "Most people look fresher and more rested, with smoother skin and softer lines. Changes are gradual and natural-looking when planned well. Ageing continues, so results need maintenance.",
      },
      {
        type: "grid",
        kicker: "Care team",
        title: "Who Will Treat You",
        cols: 2,
        items: [
          "Dr. Abinaya RM, Dermatologist – assesses you, plans the programme and gives injectable and medical treatments.",
          "Dr. Akshayaa JC, Clinical Cosmetologist – performs the cosmetic sessions, such as peels and facials, within the plan.",
        ],
      },
    ],
    related: [
      "Anti-Aging Treatments",
      "Chemical Peel Treatment",
      "Skin Boosters",
      "PRP Facial Treatment",
      "Botox (Anti-Wrinkle Injections)",
      "Dermal Fillers",
      "HIFU Treatment",
      "RF Skin Tightening",
      "Thread Lift",
    ],
    faqTitle: "Frequently Asked Questions About the Celebrity Age Reversal Programme",
    faqs: [
      { q: "Does the Celebrity Age Reversal programme reverse ageing?", a: "No. It improves visible signs of ageing, such as lines, dullness and mild sagging. It does not stop or reverse the ageing process." },
      { q: 'Why is it called "celebrity"?', a: '"Celebrity Age Reversal" is the clinic\'s name for the programme. It does not mean any celebrity has endorsed it.' },
      { q: "What is included in the programme?", a: "It combines treatments for skin quality, lines, volume and firmness, chosen for you after assessment. The exact components are explained at your consultation." },
      { q: "How is it different from booking treatments separately?", a: "The programme is planned as one sequence with set phases and review visits, so treatments are timed to work together." },
    ],
    cta: {
      title: "Book a Programme Consultation in Ambattur",
      text: "The doctor will assess your skin and explain which phases and treatments your programme would include, the timeline and realistic results.",
    },
  },
  "botox-treatment": {
    meta: {
      title: "Botox in Ambattur | Doctor-Given Anti-Wrinkle Injections",
      description: "Frown lines or crow's feet? Learn how anti-wrinkle injections work, how long results last and the risks, with a doctor in Ambattur.",
    },
    // Add a Drug (botulinum toxin) entity only once the brand is confirmed.
    schema: { name: "Botulinum toxin injection", alternateName: "Anti-wrinkle injections", procedureType: "PercutaneousProcedure" },
    hero: {
      kicker: "Understand Anti-Wrinkle Injections",
      words: [["Botox"], ["(Anti-Wrinkle"], ["Injections)", true], ["in"], ["Ambattur"]],
      lead: "Learn what botulinum toxin treats, how long it lasts and who it suits.",
      bookLabel: "Book an Anti-Wrinkle Consultation",
      badge: "Assessed by a doctor first",
    },
    quick: {
      title: "Anti-Wrinkle Injections at a Glance",
      text: "Anti-wrinkle injections use small doses of purified botulinum toxin to relax the muscles that cause expression lines, such as frown lines, forehead lines and crow's feet. Results start to show in a few days, peak at about two weeks and usually last three to four months. It is a prescription medicine, so it should only be given by a trained doctor in a medical setting. \"Botox\" is one brand; other botulinum toxin brands exist.",
      points: [
        "Takes about 15–20 minutes",
        "Results appear in 3–5 days and peak at about 2 weeks",
        "Usually lasts 3–4 months",
        "Side effects are usually mild and temporary",
      ],
    },
    blocks: [
      {
        type: "table",
        side: true,
        kicker: "Areas",
        title: "What Anti-Wrinkle Injections Treat",
        headers: ["Commonly treated", "Not treated by Botox"],
        rows: [
          ["Frown lines between the brows", "Lines present at rest from volume loss (fillers may suit)"],
          ["Forehead lines", "Sagging skin or jowls"],
          ["Crow's feet", "Pigmentation, texture or acne scars"],
          ["Other uses [confirm, e.g. jaw (masseter) slimming, excess underarm sweating]", "Deep static folds such as nose-to-mouth lines"],
        ],
        links: { fillers: "Dermal Fillers", "Sagging skin": "Skin Tightening & Lifting", "Deep static folds": "Anti-Aging Treatments" },
      },
      {
        type: "callout",
        kicker: "Procedure",
        title: "What Happens During Treatment",
        text: "The doctor assesses your lines while you move your face, marks the injection points and gives a few small injections with a very fine needle. Injections are given by a doctor: Dr. Abinaya RM [confirm injector]. [Confirm brand(s) used: use the word \"Botox\" only if Allergan Botox is used.]",
      },
      {
        type: "table",
        side: true,
        kicker: "Timeline",
        title: "Results Timeline",
        headers: ["Time", "What to expect"],
        rows: [
          ["Day 1", "Small bumps at injection points settle within an hour"],
          ["Days 3–5", "Lines start to soften"],
          ["About 2 weeks", "Full effect; a review visit may be offered"],
          ["3–4 months", "Muscle movement gradually returns; repeat treatment if wanted"],
        ],
      },
      {
        type: "grid",
        kicker: "Side effects",
        title: "Side Effects and Who Should Avoid It",
        cols: 2,
        items: [
          "Common: mild pain, redness or bruising at injection sites, and headache",
          "Uncommon: temporary drooping of an eyelid or brow, which settles as the effect wears off",
          "Not given during pregnancy or breastfeeding, with certain nerve or muscle conditions, or with infection at the injection site",
          "Avoid strenuous exercise for a few hours and do not rub the area on the day",
        ],
      },
    ],
    related: ["Dermal Fillers", "Anti-Aging Treatments", "Skin Tightening & Lifting"],
    faqTitle: "Frequently Asked Questions About Anti-Wrinkle Injections",
    faqs: [
      { q: "How long does Botox last?", a: "Results usually last three to four months. With repeated treatments, some people find the effect lasts a little longer." },
      { q: "Will I look frozen after Botox?", a: "Not if the dose and placement are planned for natural movement. The aim is to soften lines while keeping expression." },
      { q: "When will I see results from anti-wrinkle injections?", a: "Lines usually begin to soften in three to five days, with the full effect at about two weeks." },
      { q: "Is Botox safe?", a: "When given by a trained doctor with a genuine product, side effects are usually mild and temporary. Injections at salons, parties or homes are unsafe." },
      { q: "What is the difference between Botox and fillers?", a: "Botox relaxes muscles to soften expression lines. Fillers add volume to areas such as the lips, cheeks or under-eyes." },
    ],
    cta: {
      title: "Book an Anti-Wrinkle Consultation in Ambattur",
      text: "The doctor will assess your lines, explain whether anti-wrinkle injections suit you, the product used and how long results usually last.",
    },
  },

  "brow-enhancement": {
    meta: {
      title: "Brow Enhancement in Ambattur | Shape, Fill & Define",
      description: "Sparse or uneven brows? Explore brow enhancement options in Ambattur, how long results last, hygiene and aftercare before you book.",
    },
    schema: { type: "service", name: "Brow Enhancement", serviceType: "Cosmetic brow pigmentation" },
    hero: {
      kicker: "Thoughtful Brow Enhancement",
      words: [["Brow"], ["Enhancement", true], ["in"], ["Ambattur"]],
      lead: "Understand the available technique and what to expect from the procedure.",
      bookLabel: "Book a Brow Consultation",
      badge: "Shape, Fill & Define",
    },
    quick: {
      title: "Brow Enhancement at a Glance",
      text: "Brow enhancement at Virtue uses cosmetic pigmentation to fill sparse areas and define the brow shape. [Confirm techniques offered, e.g. microblading (hair-like strokes) and powder or ombré brows (soft shading).] It is a form of cosmetic tattoo: pigment is placed in the upper skin, so results are long-lasting but fade over time and need touch-ups.",
      points: [
        "Usually 2 sessions: the first treatment and a touch-up [confirm interval, e.g. 4–8 weeks]",
        "Results usually last 1–3 years, depending on technique and skin",
        "Oily skin tends to blur hair strokes faster",
        "Sterile, single-use needles and blades must be used",
      ],
    },
    blocks: [
      {
        type: "table",
        kicker: "Techniques",
        title: "Brow Techniques",
        headers: ["Technique", "Look", "Often suits"],
        rows: [
          ["Microblading", "Fine, hair-like strokes", "Normal to dry skin; natural look"],
          ["Powder or ombré brows", "Soft, shaded, makeup-like fill", "Oily skin; a fuller look"],
          ["Offered at the clinic", "[confirm]", "—"],
        ],
      },
      {
        type: "panel",
        kicker: "Suitability",
        title: "Who Should Wait or Avoid It",
        items: [
          "Pregnancy or breastfeeding",
          "Active eczema, psoriasis, infection or acne on the brows",
          "Keloid-prone skin or a known allergy to pigment",
          "Recent isotretinoin or blood-thinning medicines, without the doctor's advice",
        ],
      },
      {
        type: "timeline",
        kicker: "Healing and risks",
        title: "Healing, Aftercare and Risks",
        steps: [
          { title: "Healing", text: "Brows look darker for the first week, then flake and soften. Keep them dry and avoid picking, makeup, sweating and swimming for about 7–10 days." },
          { title: "Risks", text: "Infection, allergic reaction to pigment, lumps under the skin (granulomas), colour change over time, and swelling or burning in rare cases during an MRI scan. Removal is difficult and may need several laser sessions." },
        ],
      },
      {
        // Performed by a certified nurse (client, 7 Dec 2026): no profile page or link for the nurse.
        type: "grid",
        kicker: "Care team",
        title: "Who Will Treat You",
        cols: 2,
        items: [
          "[Name], Certified Permanent Makeup Nurse – designs the brow shape and performs the pigmentation. [certification body and year]",
          "Dr. Abinaya RM, Dermatologist – checks the skin is healthy and suitable before treatment.",
        ],
      },
    ],
    related: ["Laser Tattoo Removal", "Lip Pigmentation Treatment", "Lash Enhancement"],
    faqTitle: "Frequently Asked Questions About Brow Enhancement",
    faqs: [
      { q: "How long does microblading last?", a: "Microblading usually lasts about one to two years before it fades noticeably. Powder brows often last a little longer. Touch-ups maintain the result." },
      { q: "Does brow pigmentation hurt?", a: "Numbing cream is used, so most people feel scratching or light pressure rather than pain." },
      { q: "Can brow pigmentation be removed?", a: "It can be lightened or removed with laser, often over several sessions. Some pigments change colour when lasered, so a test spot is done first." },
      { q: "Can I get brow pigmentation if I have oily skin?", a: "Yes, but hair-like strokes may blur sooner on oily skin. Powder or shaded brows often hold better." },
    ],
    cta: {
      title: "Book a Brow Consultation in Ambattur",
      text: "Your brow shape and colour are designed with you before any pigment is placed, after a check that your skin is suitable.",
    },
  },
};
