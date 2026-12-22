/**
 * Long-form content for an individual service page (design: service-page template, 07 Dec).
 * Text in [square brackets] is a clinic fact still to confirm; Tbc strips it before rendering.
 */

/** A section heading block shared by most section types. */
type Heading = { kicker: string; title: string };

export type DetailBlock =
  /** Data table; `side` puts the heading in a sticky column beside the table. */
  | (Heading & {
      type: "table";
      text?: string;
      note?: string;
      side?: boolean;
      headers: string[];
      rows: string[][];
      /** Optional pill above the first cell of each row ("rx" = Prescription, "ic" = In-clinic). */
      tags?: ("rx" | "ic" | undefined)[];
      /** Optional coloured dot before the first cell of each row: [colour, size in px]. */
      dots?: [string, number][];
      /** Phrase in a header or cell → service title it links to (first match per cell; skipped if the page does not exist). */
      links?: Record<string, string>;
    })
  /** Numbered cards in a 2- or 3-column grid. */
  | (Heading & { type: "grid"; items: string[]; cols?: 2 | 3; note?: string; links?: Record<string, string> })
  /** Dark panel: heading on the left, ticked list on the right. */
  | (Heading & { type: "panel"; intro?: string; items: string[]; note?: string })
  /** Gold-ruled callout: heading on the left, one paragraph on the right. `links` as for tables. */
  | (Heading & { type: "callout"; text: string | string[]; links?: Record<string, string> })
  /** Numbered steps (three joined by a line, or two side by side); a step may hold a ticked list instead of text. */
  | (Heading & { type: "timeline"; steps: { title: string; text?: string; items?: string[] }[] })
  /** Ticked aftercare / risks card beside a dark "What Affects the Cost" card. */
  | (Heading & { type: "care"; items: string[]; cost: string; costTitle?: string })
  /** Full-width dark "What Affects the Cost" panel. */
  | { type: "cost"; text: string; costTitle?: string };

export type ServiceDetail = {
  /**
   * Title tag and meta description from the SEO workbook (brand-free; used as the absolute title).
   * `noindex` keeps a page out of search and the sitemap until it is signed off.
   */
  meta?: { title: string; description: string; noindex?: boolean };
  /**
   * Structured data from the page brief. Default: a MedicalProcedure named after the service, plus FAQPage.
   * "condition" = MedicalCondition, "service" = Service, "none" = MedicalWebPage only. `faq: false` drops FAQPage.
   */
  schema?: {
    type?: "procedure" | "condition" | "service" | "none";
    name?: string;
    alternateName?: string | string[];
    procedureType?: "SurgicalProcedure" | "NoninvasiveProcedure" | "PercutaneousProcedure";
    faq?: boolean;
    /** Service only: schema.org serviceType when it differs from the name. */
    serviceType?: string;
  };
  hero: {
    kicker: string;
    /** Headline words; `true` = italic teal accent. */
    words: [string, boolean?][];
    lead: string;
    bookLabel: string;
    /** Text on the dark floating card over the photo. */
    badge: string;
  };
  quick: { title: string; text: string; points: string[] };
  blocks: DetailBlock[];
  /** Start the alternating section backgrounds on mist instead of white. */
  startMist?: boolean;
  /** Related service titles (linked when the page exists). */
  related: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
};
