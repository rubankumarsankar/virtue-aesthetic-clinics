import type { HubContent } from "./types";

export const laserHub: HubContent = {
  path: "/treatments/laser",
  name: "Laser & Energy-Based Treatments",
  meta: {
    title: "Laser Treatments in Ambattur – Hair Removal, CO2, Pico & HIFU",
    description:
      "Laser & energy-based treatments at Virtue Aesthetic Clinic, Ambattur: laser hair removal, tattoo removal, CO2, Pico, carbon laser, MNRF, RF microneedling, HIFU and RF skin tightening — matched to your skin tone.",
  },
  hero: {
    kicker: "Precision-Led Laser & Device Treatments",
    words: [["Laser"], ["&"], ["Energy-Based", true], ["Treatments"], ["in"], ["Ambattur"]],
    size: 84,
    lead: "Explore available options for hair reduction, skin concerns and rejuvenation.",
    bookLabel: "Book a Laser Consultation",
    servicesLabel: "View All 9 Laser Services",
    image: { src: "/images/hubs/laser/hero-v2.webp", alt: "Laser treatment console and applicators in a clinic treatment room" },
    imageAlt: "Laser dermatology treatment equipment in clinic",
    tint: "linear-gradient(120deg,#D5E6E2 0%,#5A8F87 60%,#173532 100%)",
    chipKicker: "Laser & Devices",
    chipTitle: "8 services in 3 groups",
    badge: "Matched to your skin tone",
    variant: "dark",
    specs: [
      { label: "Laser", value: "Light energy" },
      { label: "RF", value: "Radiofrequency" },
      { label: "HIFU", value: "Ultrasound" },
    ],
  },
  intro: {
    kicker: "How it works",
    title: "Lasers, Radiofrequency and Ultrasound",
    paragraphs: [
      "This category covers procedures that use focused energy to treat the skin or hair follicles. Some use laser light, others use radiofrequency or ultrasound.",
      "The device matters less than the match. The same laser can suit one person and be unsuitable for another, depending on the concern, skin tone and how much downtime you can manage.",
    ],
  },
  services: {
    anchor: "laser-services",
    kicker: "9 laser & device services",
    title: "Laser & Energy-Based Services",
    text: "Nine services in three groups. Select a service to read about the device, suitability, sessions and recovery.",
    groups: ["Hair & Tattoo Removal", "Resurfacing, Scars & Pigmentation", "Skin Tightening"],
    items: [
      { group: "Hair & Tattoo Removal", title: "Laser Hair Removal", slug: "laser-hair-reduction", text: "Laser energy targets the pigment in hair follicles to reduce regrowth. It reduces hair rather than removing it permanently. Most people need several sessions a few weeks apart, plus occasional maintenance.", tbc: "[Name the laser type, e.g. diode.]", cta: "Explore Laser Hair Removal", alt: "The clinic's laser hair removal device", image: { src: "/images/hubs/laser/laser-hair-removal.webp", alt: "Clinician positioning a laser hair reduction handpiece near a forearm" } },
      { group: "Hair & Tattoo Removal", title: "Laser Tattoo Removal", text: "Laser pulses break tattoo ink into smaller particles that the body gradually clears. Sessions depend on the ink colours, depth, age and location of the tattoo, and complete clearance is not always possible.", cta: "Explore Laser Tattoo Removal", alt: "Laser handpiece used for tattoo removal", image: { src: "/images/hubs/laser/laser-tattoo-removal.webp", alt: "Clinician assessing a forearm tattoo before laser removal" } },
      { group: "Resurfacing, Scars & Pigmentation", title: "CO2 Laser Treatment", text: "An ablative laser that removes thin layers of skin to improve texture, acne scars and some marks. It needs recovery time, and brown skin has a higher risk of long-term colour change, so suitability is checked carefully.", tbc: "[Confirm fractional or fully ablative.]", cta: "Explore CO2 Laser Treatment", alt: "The clinic's CO2 laser device", image: { src: "/images/hubs/laser/co2-laser-treatment.webp", alt: "Detail of an inactive fractional CO2 laser handpiece on its articulated arm" } },
      { group: "Resurfacing, Scars & Pigmentation", title: "Pico Laser Treatment", text: "Delivers energy in extremely short pulses, measured in picoseconds. It may be used for certain types of pigmentation and for tattoo removal.", tbc: "[Confirm device model and approved uses.]", cta: "Explore Pico Laser Treatment", alt: "The clinic's pico laser device", image: { src: "/images/hubs/laser/pico-laser-treatment.webp", alt: "Unbranded pico laser console and handheld applicator in a treatment room" } },
      { group: "Resurfacing, Scars & Pigmentation", title: "Carbon Laser Treatment", text: "A thin carbon lotion is applied to the skin and then treated with a laser. It is mainly used for oily skin, enlarged pores and dullness.", tbc: "[Confirm device and that this is a separate service from Pico.]", cta: "Explore Carbon Laser Treatment", alt: "Carbon laser treatment setup", image: { src: "/images/hubs/laser/carbon-laser-treatment.webp", alt: "Clinician brushing a thin cosmetic charcoal mask onto a cheek" } },
      { group: "Resurfacing, Scars & Pigmentation", title: "RF Microneedling (MNRF)", slug: "rf-microneedling", text: "Combines microneedling with radiofrequency heat beneath the surface to improve scars and texture. It carries a lower risk of colour change than some ablative lasers, which can make it a better fit for brown skin.", cta: "Explore RF Microneedling (MNRF)", alt: "RF microneedling handpiece", image: { src: "/images/hubs/laser/rf-microneedling-mnrf.webp", alt: "RF microneedling pen with unopened cartridge on a sterile tray" } },
      { group: "Skin Tightening", title: "HIFU Treatment", text: "High-intensity focused ultrasound sends heat into the deeper layers beneath the skin while leaving the surface intact. It is used for mild to moderate laxity of the face and neck. Results build gradually and are modest compared with surgery.", cta: "Explore HIFU Treatment", alt: "The clinic's HIFU device", image: { src: "/images/hubs/laser/hifu-treatment.webp", alt: "Ultrasound skin tightening handpiece against the jawline" } },
      { group: "Skin Tightening", title: "RF Skin Tightening", slug: "radiofrequency-skin-treatment", text: "Radiofrequency heats the tissue beneath the skin to encourage collagen and gentle tightening. It usually involves a series of sessions, with little or no downtime.", cta: "Explore RF Skin Tightening", alt: "Radiofrequency skin tightening device", image: { src: "/images/hubs/laser/rf-skin-tightening.webp", alt: "Radiofrequency applicator held against the lower cheek" } },
    ],
  },
  assess: {
    kicker: "Clinical assessment",
    title: "Is Laser Treatment Safe for Your Skin Tone?",
    image: { src: "/images/hubs/laser/assessment.webp", alt: "Clinician examining skin tone before a device consultation, inactive equipment behind" },
    imageAlt: "Doctor reviewing skin before a laser session",
    tint: "linear-gradient(160deg,#D5E6E2,#5A8F87)",
    badge: "Settings matched to your skin",
    rows: [
      { title: "Skin Tone Changes the Settings", text: "Brown and darker skin has more melanin, which absorbs laser energy. This raises the risk of the treated skin darkening or lightening, usually temporarily but occasionally permanently. Device choice and settings are adjusted to reduce that risk." },
      { title: "Patch Tests", text: "[Confirm: a test patch is done before the first session to check how your skin responds.]" },
      { title: "When Treatment Is Postponed", text: "Laser treatment may be delayed if you have a recent tan, an active skin infection or cold sore in the area, are pregnant, or take certain acne medicines or medicines that make your skin sun-sensitive. Tell the doctor about all your medicines." },
    ],
  },
  consult: [
    { title: "Tell Us the Concern and Area", text: "Share what you would like treated, any recent sun exposure or tanning, and all the medicines you take." },
    { title: "Skin and Suitability Check", text: "The doctor checks your skin tone and history to decide whether a laser or device is suitable for you, and how it may be set." },
    { title: "Plan, Sessions and Aftercare", text: "If treatment is suitable, the doctor explains the device, the likely number of sessions, downtime and sun protection, or tells you if laser is not the right option." },
  ],
  expect: {
    kicker: "Choosing a device",
    title: "Choosing a Laser or Device",
    cards: [
      { title: "Ablative or Non-Ablative", text: "Ablative lasers such as CO2 remove the outer layer of skin. They give stronger results but need more recovery. Non-ablative devices heat the skin without removing it, so results are subtler and recovery is shorter." },
      { title: "Downtime Varies Widely", text: "Some treatments leave mild redness for a few hours. After an ablative laser, new skin usually takes 7 to 10 days to form, and full recovery takes longer. Ask about downtime before booking around work or events." },
      { title: "Sun Protection Before and After", text: "Avoid tanning before treatment and protect treated skin from the sun for several weeks afterwards. Daily broad-spectrum sunscreen lowers the risk of pigment changes." },
      { title: "Realistic Results", text: "Laser hair removal reduces hair but does not remove it permanently. Skin tightening is modest compared with surgery. Some tattoos do not clear completely." },
    ],
  },
  approach: {
    title: "Laser Care at Virtue",
    text: "Laser and device treatments are planned by [Dr. Deepak Raj, Consultant Dermatologist – verify] and performed by [who performs the sessions – verify]. The clinic uses [list verified devices and models].",
  },
  faqTitle: "Frequently Asked Questions About Laser Treatments",
  faqs: [
    { q: "Is laser hair removal permanent?", a: "Not fully. Some hair may be removed permanently, but some regrowth is common, and it is often finer and lighter. Occasional maintenance sessions may be needed." },
    { q: "Do laser treatments hurt?", a: "Most people feel heat, snapping or tingling. Comfort depends on the device and the area. [Confirm whether numbing cream or cooling is used.]" },
    { q: "Can I have laser treatment if I have a tan?", a: "Usually not straight away. A recent tan increases the risk of pigment changes, so treatment is often postponed until the tan fades." },
    { q: "Which is better for acne scars: CO2 laser or RF microneedling?", a: "It depends on the scar type, your skin tone and how much downtime you can manage. CO2 laser can give stronger resurfacing but needs longer recovery and carries a higher risk of colour change in brown skin. RF microneedling has a lower colour-change risk." },
    { q: "What is the difference between MNRF and RF microneedling?", a: "Both deliver radiofrequency through fine needles. [Clinic to confirm how its MNRF service differs from RF microneedling, or merge the two pages.]" },
    { q: "Is HIFU the same as a facelift?", a: "No. HIFU is non-surgical and gives modest tightening that develops over months. A surgical facelift gives a stronger, longer-lasting lift but involves surgery and recovery." },
  ],
  cta: {
    title: "Book a Laser Consultation in Ambattur",
    text: "Tell us the concern and the area you want treated. The doctor will check your skin tone and history and recommend a device, or tell you if laser is not the right option.",
  },
};
