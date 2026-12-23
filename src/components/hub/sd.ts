/**
 * Tailwind class sets for the service detail sections (and the clinician profile that reuses them).
 * `sd-mist` stays on mint sections as a marker: cards inside read it through the `in-[.sd-mist]:` variant.
 * Global `.h2`, `.kick`, `.sec` and `.rv` still supply heading type, kicker style, section rhythm and scroll reveal.
 */

type ClassValue = string | false | null | undefined;
export const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

const oneColumn = "max-[960px]:grid-cols-[minmax(0,1fr)]";
/** Section heading size used by every block. Below 960px the global `.h2` rule takes over. */
const h2Size = "[&_.h2]:text-[clamp(34px,3.8vw,50px)] [&_.h2]:leading-[1.04]";
/** Ink link with a gold underline that turns teal on hover. */
const inkLink = (thickness: string, offset: string, animated = true) =>
  cx(
    "[&_a]:text-ink [&_a]:underline [&_a]:decoration-gold [&_a:hover]:text-teal [&_a:hover]:decoration-teal",
    thickness,
    offset,
    animated && "[&_a]:transition-[color,text-decoration-color] [&_a]:duration-[250ms]",
  );

export const sd = {
  mist: "sd-mist bg-mint",
  stack: "flex flex-col gap-9",
  head: cx("flex max-w-[820px] flex-col gap-4", h2Size),
  sub: cx("text-[17px] leading-[1.7] text-muted", inkLink("[&_a]:decoration-2", "[&_a]:underline-offset-[5px]")),
  note: "max-w-[900px] text-[16px] leading-[1.7] text-muted",

  qa: cx(
    "grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-10 rounded-[32px] border border-line bg-white p-11 shadow-[0_40px_80px_-55px_rgba(23,53,50,.5)]",
    oneColumn,
    "max-[960px]:p-7",
  ),
  qaP: "text-[17px] leading-[1.75] text-muted",
  qaBox: "rounded-3xl bg-mint p-7",

  side: cx("grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-14", oneColumn),
  sticky: "sticky top-[120px] max-[960px]:static",

  grid: (cols: 2 | 3) => cx("grid gap-3.5", cols === 2 ? "grid-cols-2" : "grid-cols-3", "max-[960px]:grid-cols-1"),
  cause:
    "flex items-start gap-3.5 rounded-[22px] border-[1.5px] border-line bg-white p-[22px] transition-[border-color,translate] duration-[350ms] hover:-translate-y-[3px] hover:border-teal",
  causeP: cx("pt-2 text-[16px] leading-[1.55] text-ink", inkLink("[&_a]:decoration-[1.5px]", "[&_a]:underline-offset-4", false)),

  panel: cx(
    "grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-10 rounded-[28px] bg-ink p-12 text-white [&_.h2]:text-white",
    h2Size,
    oneColumn,
    "max-[960px]:p-7",
  ),
  panelP: "text-[15px] leading-[1.7] text-mist",

  callout: cx(
    "grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-12 border-l-4 border-gold py-2 pr-0 pl-10",
    h2Size,
    oneColumn,
    "max-[960px]:gap-5 max-[960px]:pl-6",
  ),
  calloutP: cx("text-[19px] leading-[1.7] text-ink", inkLink("[&_a]:decoration-2", "[&_a]:underline-offset-[5px]")),

  timeline: (two: boolean) => cx("relative grid gap-5 max-[960px]:grid-cols-1", two ? "grid-cols-2" : "grid-cols-3"),
  line: "absolute top-[58px] right-[60px] left-[60px] h-0.5 bg-line max-[960px]:hidden",
  lineFill: "block h-full origin-left bg-[linear-gradient(90deg,var(--teal),var(--gold))]",
  step: "group/step relative flex flex-col gap-3 rounded-[28px] bg-mint p-[30px] transition-[translate] duration-[400ms] hover:-translate-y-[5px] in-[.sd-mist]:bg-white",
  stepTitle: "text-[25px] leading-[1.15]",
  stepP: "text-[15px] leading-[1.65] text-muted",
  stepNum: (first: boolean) =>
    cx(
      "mb-2 grid size-14 place-items-center rounded-full font-display text-[21px] leading-[normal] font-normal transition-[background,color] duration-[400ms]",
      "shadow-[0_0_0_6px_#fff,0_0_0_7px_var(--mint-2)] in-[.sd-mist]:shadow-[0_0_0_6px_var(--mint),0_0_0_7px_var(--mint-2)]",
      first ? "bg-ink text-gold" : "bg-white text-ink group-hover/step:bg-ink group-hover/step:text-gold",
    ),
  stepDot: "size-2.5 rounded-full bg-current",

  care: cx("grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] items-stretch gap-5", oneColumn),
  yes: cx(
    "flex flex-col gap-4 rounded-[28px] bg-white p-10 shadow-[inset_0_0_0_1.5px_var(--mint-2)] in-[.sd-mist]:shadow-none max-[960px]:p-7",
    h2Size,
  ),
  no: cx("flex flex-col gap-4 rounded-[28px] bg-ink p-10 text-white max-[960px]:p-7 [&_.h2]:text-white", h2Size),
  noP: "text-[16px] leading-[1.7] text-mist",

  related: {
    section: "sec bg-mint py-24 max-[640px]:py-[72px]",
    wrap: "flex flex-col gap-[34px]",
    head: "flex flex-col gap-3.5 [&_.h2]:text-[clamp(38px,4.2vw,56px)] [&_.h2]:leading-[1.02]",
    grid: "grid grid-cols-3 gap-[18px] max-[960px]:grid-cols-2 max-[640px]:grid-cols-1",
    card: "group/card flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white text-ink no-underline shadow-[0_24px_55px_-44px_rgba(23,53,50,.55)] transition-[translate,box-shadow] duration-[350ms] hover:-translate-y-[5px] hover:shadow-[0_34px_65px_-40px_rgba(23,53,50,.48)]",
    media:
      "img block aspect-[16/10] bg-[linear-gradient(150deg,var(--mint-2),#B9D3CD)] [&_img]:transition-[scale] [&_img]:duration-[600ms] [&_img]:ease-[cubic-bezier(.2,.7,.2,1)] group-hover/card:[&_img]:scale-[1.035]",
    copy: "flex flex-col gap-[9px] p-[22px]",
    group: "font-body text-[12px] leading-[normal] font-semibold tracking-[.1em] text-[#5F7471] uppercase",
    title: "font-display text-[clamp(22px,2vw,28px)] leading-[1.12] font-normal",
    more: "flex justify-between gap-3 pt-[5px] text-[14px] font-semibold text-teal",
  },
} as const;

/** Ticked lists: the default (quick answer), on the dark panel, in the care card, and inside a timeline step. */
export type TickTone = "default" | "panel" | "care" | "step";
export const ticks = {
  list: (tone: TickTone) => cx("m-0 flex list-none flex-col p-0", tone === "step" ? "gap-2.5" : "gap-3"),
  item: (tone: TickTone) =>
    cx(
      "flex items-start",
      tone === "step" ? "gap-2.5 text-[14.5px] leading-[1.55] text-muted" : "gap-3 leading-[1.55]",
      tone === "default" && "text-[15.5px] text-ink",
      tone === "care" && "text-[16px] text-ink",
      tone === "panel" && "text-[16px] text-[#E6EFED]",
    ),
  icon: (tone: TickTone) =>
    cx(
      "-mt-px grid flex-none place-items-center rounded-full",
      tone === "panel" ? "size-[30px] bg-gold text-ink" : "bg-teal text-white",
      tone === "care" && "size-[30px]",
      tone === "step" && "size-[22px]",
      tone === "default" && "size-[26px]",
    ),
};

/** Comparison tables: a white card on desktop, stacked label/value rows below 960px. */
export const table = {
  table:
    "w-full border-separate border-spacing-0 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-45px_rgba(23,53,50,.45)] max-[960px]:block",
  head: "max-[960px]:hidden",
  th: "bg-ink px-6 py-[18px] text-left font-body text-[13px] leading-[normal] font-semibold tracking-[.08em] text-gold uppercase [&_a]:text-inherit [&_a]:underline-offset-4 [&_a:hover]:text-white",
  body: "max-[960px]:block",
  row: "[&:hover>td]:bg-[#F6FAF9] max-[960px]:block max-[960px]:w-full max-[960px]:border-t-8 max-[960px]:border-mint max-[960px]:py-1.5",
  td: cx(
    "border-t border-mint px-6 py-[18px] align-top text-[15px] leading-[1.55] text-muted transition-[background] duration-[250ms]",
    "first:font-display first:text-[20px] first:leading-[1.3] first:font-normal first:text-ink",
    inkLink("[&_a]:decoration-[1.5px]", "[&_a]:underline-offset-4"),
    "max-[960px]:block max-[960px]:w-full max-[960px]:border-0 max-[960px]:px-5 max-[960px]:py-1.5",
  ),
  /** Add only when the cell has a non-empty data-label. */
  label:
    "max-[960px]:before:mb-1 max-[960px]:before:block max-[960px]:before:font-body max-[960px]:before:text-[12px] max-[960px]:before:leading-[normal] max-[960px]:before:font-semibold max-[960px]:before:tracking-[.08em] max-[960px]:before:text-[#5F7471] max-[960px]:before:uppercase max-[960px]:before:content-[attr(data-label)]",
  tag: (tone: "rx" | "ic") =>
    cx(
      "mb-1.5 inline-block rounded-full px-[9px] py-1 font-body text-[12px] leading-[normal] font-semibold tracking-[.06em] uppercase",
      tone === "rx" ? "bg-mint text-teal" : "bg-[#F1E4D4] text-[#8A5A3B]",
    ),
  dot: "inline-flex items-center gap-3",
  dotMark: "block flex-none rounded-full shadow-[0_0_0_5px_#F6FAF9]",
};
