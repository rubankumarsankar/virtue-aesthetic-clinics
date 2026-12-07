/**
 * Long-form content for an individual service page (design: service-page template, 07 Dec).
 * Text in [square brackets] is a clinic fact still to confirm; it renders highlighted.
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
    })
  /** Numbered cards in a 2- or 3-column grid. */
  | (Heading & { type: "grid"; items: string[]; cols?: 2 | 3; note?: string })
  /** Dark panel: heading on the left, ticked list on the right. */
  | (Heading & { type: "panel"; intro?: string; items: string[]; note?: string })
  /** Gold-ruled callout: heading on the left, one paragraph on the right. */
  | (Heading & { type: "callout"; text: string | string[] })
  /** Three numbered steps joined by a line; a step may hold a ticked list instead of text. */
  | (Heading & { type: "timeline"; steps: { title: string; text?: string; items?: string[] }[] })
  /** Ticked aftercare / risks card beside a dark "What Affects the Cost" card. */
  | (Heading & { type: "care"; items: string[]; cost: string; costTitle?: string })
  /** Full-width dark "What Affects the Cost" panel. */
  | { type: "cost"; text: string; costTitle?: string };

export type ServiceDetail = {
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
