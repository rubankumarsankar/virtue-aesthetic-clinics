export type Img = { src: string; alt: string };

export type HubService = {
  group: string;
  title: string;
  text: string;
  /** Clinic fact still to confirm, omitted from public copy, e.g. "[Name the laser type, e.g. diode.]" */
  tbc?: string;
  cta: string;
  /** URL slug when it differs from the slugified title (per the internal-linking spec). */
  slug?: string;
  /** Page title when `${title} in Ambattur` would be too long; the template adds " | Virtue Aesthetic Clinic" (keep the total ≤ 60). */
  metaTitle?: string;
  alt: string;
  image?: Img;
};

export type HeroVariant = "split" | "full" | "dark" | "mosaic" | "orbit";

export type HubCard = {
  title: string;
  text?: string;
  /** Bullet points; "Label: rest" renders the label in bold. */
  list?: string[];
};

export type HubContent = {
  /** Route, e.g. "/treatments/hair" */
  path: string;
  /** Breadcrumb / short name */
  name: string;
  meta: { title: string; description: string };
  hero: {
    kicker: string;
    /** Headline words; `true` = italic teal accent */
    words: [string, boolean?][];
    size: number;
    lead: string;
    bookLabel: string;
    servicesLabel: string;
    revline?: string;
    image?: Img;
    /** Responsive focal point passed to the hero image's object-position. */
    imagePosition?: string;
    imageAlt: string;
    tint: string;
    chipKicker: string;
    chipTitle: string;
    badge: string;
    /**
     * Hero layout: "split" (default: headline beside the lead, wide photo below), "full" (full-bleed photo with
     * glass cards), "dark" (dark panel with a scanning photo and spec chips) or "mosaic" (photo mosaic + marquee).
     */
    variant?: HeroVariant;
    /** "full" variant: frosted cards beside the headline. */
    glass?: { kicker: string; text: string }[];
    /** "dark" variant: spec chips under the photo. */
    specs?: { label: string; value: string }[];
    /** "mosaic" variant: two extra photos beside the main one. */
    mosaic?: Img[];
    /** "orbit" variant: concern labels circling the arch photo. */
    orbit?: string[];
  };
  intro: { kicker: string; title: string; paragraphs: string[] };
  services: { anchor: string; kicker: string; title: string; text: string; groups: string[]; items: HubService[] };
  assess: { kicker: string; title: string; image?: Img; imageAlt: string; tint: string; badge: string; rows: { title: string; text: string }[] };
  /** "How a Consultation Works": three steps, shown between the assessment and the expectations cards. */
  consult: { title: string; text: string }[];
  expect: { kicker: string; title: string; cards: HubCard[] };
  approach: { title: string; text: string };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const serviceHref = (hubPath: string, title: string, slug?: string) => `${hubPath}/${slug ?? slugify(title)}`;
