/**
 * Clinic-wide facts. Everything here feeds the visible pages AND the SEO / structured data.
 * Only fill optional fields with VERIFIED values — search engines and AI assistants repeat them as fact.
 */

export type ContactPoint = { display: string; href?: string };

export type OpeningHours = {
  days: ("Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday")[];
  opens: string; // "10:00"
  closes: string; // "20:00"
};

/**
 * Set to `true` only while the contact details below are placeholders: they are then shown on the pages
 * but LEFT OUT of structured data (JSON-LD) and /llms.txt, so search engines never repeat a fake number.
 */
export const USING_DUMMY_CONTACTS = false;

const phone: ContactPoint = { display: "+91 75300 30580", href: "tel:+917530030580" };
// Same number as the phone line — change here if WhatsApp uses a different number.
const WHATSAPP_NUMBER = "917530030580";

/** Message typed into WhatsApp when a visitor taps a WhatsApp button (they can edit it before sending). */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Virtue Aesthetic Clinic, I would like to book a consultation. Please share the available dates and timings.";

/** wa.me link that opens a chat with the clinic, with `message` already filled in. */
export const whatsappLink = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Prefilled message for a specific treatment page, so the clinic knows what the visitor is asking about. */
export const whatsappLinkFor = (treatment: string) =>
  whatsappLink(`Hello Virtue Aesthetic Clinic, I would like to know more about ${treatment}. Please share the available dates and timings for a consultation.`);

const whatsapp: ContactPoint = { display: "+91 75300 30580", href: whatsappLink() };
const email: ContactPoint = { display: "virtueaestheticambattur@gmail.com", href: "mailto:virtueaestheticambattur@gmail.com" };

/** Full postal address shown on the site (one place to change it). */
const address = "1st Floor, No. 67/B, N Park St., Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu 600053";

// A dummy street cannot be pinned on a real map, so until real details are set the map shows the Ambattur area.
const mapQuery = encodeURIComponent(
  USING_DUMMY_CONTACTS ? "Ambattur, Chennai, Tamil Nadu 600053" : `Virtue Aesthetic Clinic, ${address}`,
);
const mapZoom = USING_DUMMY_CONTACTS ? 14 : 17;

export const clinic = {
  name: "Virtue Aesthetic Clinic",
  phone,
  whatsapp,
  emailContact: email,
  address,
  hours: "Mon – Sun: 10:30 AM – 8:30 PM (Open 7 Days)",

  /** Structured address parts — add streetAddress / postalCode once verified. */
  postalAddress: {
    streetAddress: "1st Floor, No. 67/B, N Park St., Secretariat Colony, Venkatapuram" as string | undefined,
    postalCode: "600053" as string | undefined,
    locality: "Ambattur",
    city: "Chennai",
    region: "Tamil Nadu",
    regionCode: "IN-TN",
    country: "IN",
  },
  /** Exact map pin, e.g. { latitude: 13.11, longitude: 80.15 } — leave undefined until verified. */
  geo: undefined as { latitude: number; longitude: number } | undefined,
  /** Verified opening hours for search results, e.g. [{ days: ["Monday", ...], opens: "10:00", closes: "20:00" }]. */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:30", closes: "20:30" },
  ] as OpeningHours[],
  /**
   * Official social profiles. Paste the full URL to show the icon in the top strip
   * (and add it to structured data); leave "" to hide it.
   */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  /** Other official profiles for structured data only (e.g. the Google Business Profile URL). */
  sameAs: [] as string[],

  map: {
    embedUrl: `https://maps.google.com/maps?q=${mapQuery}&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  },
};
