/**
 * Tailwind class sets for the "canvas" kit shared by the home page, the hubs and the FAQ blocks:
 * rotating badge, floating chips, category tiles, how-we-work / why-choose / featured cards and the
 * native <details> FAQ. Hook names (cv-tile, cv-qa, cv-wcard, …) stay because home-motion.css choreographs
 * them; their hover lifts, rotations, sheen and the accordion's open animation live in styles/motion.css.
 */

type ClassValue = string | false | null | undefined;
export const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

/** Circular "Book a consultation" badge (hidden on phones). */
export const badge = (light?: boolean) =>
  cx(
    "cv-badge absolute z-4 grid size-[148px] cursor-pointer place-items-center rounded-full border-0 p-0 shadow-[0_22px_44px_-18px_rgba(15,38,36,.65)] max-[960px]:size-[116px] max-[640px]:hidden",
    light ? "bg-gold text-ink" : "bg-ink text-white",
  );
export const badgeRing = (light?: boolean) =>
  cx("cv-ring absolute inset-1.5 size-[calc(100%-12px)] animate-[spin_16s_linear_infinite]", light ? "fill-ink" : "fill-gold");
export const badgeArrow = (light?: boolean) =>
  cx(
    "ba grid size-[52px] place-items-center rounded-full",
    light ? "bg-[color-mix(in_oklab,var(--ink)_12%,transparent)]" : "bg-[color-mix(in_oklab,#fff_12%,transparent)]",
  );

/** Floating info chip on the home hero (hidden on phones). */
export const chip =
  "absolute z-3 inline-flex animate-[bob_7s_ease-in-out_infinite] items-center gap-2.5 rounded-full bg-[color-mix(in_oklab,#fff_88%,transparent)] px-4 py-3 text-[13.5px] font-semibold text-ink shadow-[0_18px_36px_-18px_rgba(15,38,36,.5)] backdrop-blur-[10px] max-[640px]:hidden [&_i]:size-2 [&_i]:rounded-full [&_i]:bg-teal [&_i]:shadow-[0_0_0_4px_color-mix(in_oklab,var(--teal)_20%,transparent)]";

/** Category tiles: the home gallery (photo on top) and the treatments-hub bento (colour blocks). */
export type TileTone = "dark" | "teal" | "sand" | "ink" | "mist";
const toneClass: Record<TileTone, string> = {
  dark: "text-white hover:text-white",
  teal: "bg-teal text-white hover:text-white",
  ink: "bg-ink text-white hover:text-white",
  sand: "bg-[color-mix(in_oklab,var(--gold)_34%,#fff)] text-ink hover:text-ink",
  mist: "bg-[color-mix(in_oklab,var(--teal)_9%,#fff)] text-ink hover:text-ink",
};
const onDark = (tone: TileTone) => tone === "dark" || tone === "teal" || tone === "ink";
export const tile = {
  root: (tone: TileTone) =>
    cx(
      "cv-tile group/tile @container relative isolate flex min-h-[240px] flex-col overflow-hidden rounded-[30px] no-underline hover:shadow-[0_36px_60px_-36px_rgba(15,38,36,.55)]",
      "before:absolute before:-top-[110px] before:-right-[90px] before:z-[-1] before:size-[260px] before:rounded-full before:bg-[color-mix(in_oklab,currentColor_7%,transparent)] before:content-['']",
      toneClass[tone],
    ),
  /** The gallery's 16:9 photo band. */
  media: "media img still relative h-auto flex-none aspect-video rounded-none",
  /** Copy block; `photo` (gallery) stays a column, the bento splits into two columns on wide tiles. */
  body: (photo: boolean) =>
    cx(
      "flex flex-1 flex-col gap-3.5",
      photo
        ? "p-[clamp(20px,6cqi,30px)]"
        : "p-[26px] @min-[540px]:grid @min-[540px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] @min-[540px]:grid-rows-[auto_1fr_auto] @min-[540px]:gap-x-8 @min-[540px]:gap-y-3.5 @min-[540px]:p-8",
    ),
  title: "m-0 self-start font-display text-[clamp(26px,8.5cqi,42px)] leading-[1.04] font-normal tracking-[-.01em] text-balance @min-[540px]:text-[clamp(34px,7cqi,52px)]",
  textBlock: "flex flex-col items-start gap-2.5 @min-[540px]:self-end",
  /** `tx` stays as the hook home-motion lifts on hover. */
  text: "tx text-[14.5px] leading-[1.6] text-white @min-[540px]:text-[15.5px]",
  foot: "tf mt-auto flex items-center justify-between gap-3 text-[14.5px] font-semibold @min-[540px]:col-span-full",
  arrow: (tone: TileTone) =>
    cx(
      "ta grid size-11 flex-none place-items-center rounded-full group-hover/tile:bg-gold group-hover/tile:text-ink",
      tone === "dark" ? "bg-[rgba(255,255,255,.14)] text-white" : "bg-white text-ink",
    ),
  onDark,
};

/** Native exclusive-accordion FAQ. */
export const faq = {
  grid: "cv-faqg grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(32px,5vw,64px)] max-[960px]:grid-cols-[minmax(0,1fr)] [&>:first-child]:sticky [&>:first-child]:top-[120px] max-[960px]:[&>:first-child]:static",
  list: "border-b border-line",
  item: "cv-qa group/qa border-t border-line [interpolate-size:allow-keywords]",
  question:
    "flex cursor-pointer list-none items-center justify-between gap-6 py-[26px] font-display text-[clamp(22px,2vw,28px)] leading-[1.2] font-normal text-balance text-ink transition-colors duration-300 hover:text-teal [&::-webkit-details-marker]:hidden",
  toggle:
    "pm grid size-11 flex-none place-items-center rounded-full bg-mint text-ink group-open/qa:bg-ink group-open/qa:text-white in-[.cv-mist]:bg-white in-[.cv-mist]:group-open/qa:bg-ink",
  answer: "ans max-w-[860px] pr-16 pb-7 text-[16.5px] leading-[1.7] text-pretty text-muted max-[960px]:pr-0",
};

/** Home: "how we work" cards. */
export const how = {
  grid: "cv-how relative grid grid-cols-4 gap-4 max-[640px]:grid-cols-1 min-[641px]:max-[960px]:grid-cols-2",
  line: "absolute -top-7 right-7 left-7 h-0.5 bg-line max-[960px]:hidden",
  lineFill: "cv-grow block h-full origin-left bg-[linear-gradient(90deg,var(--teal),var(--gold))]",
  card: "cv-hcard relative flex flex-col gap-3.5 rounded-[28px] bg-white p-7 hover:shadow-[0_30px_60px_-36px_rgba(23,53,50,.45)]",
  title: "text-[26px] leading-[1.12]",
  text: "text-[15px] leading-[1.6] text-muted",
};

/** Home: "why choose" — a photo lead card and a stacked list whose cards show a faded photo on the right. */
export const why = {
  grid: "cv-whyg relative z-1 grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-4 max-[960px]:grid-cols-[minmax(0,1fr)]",
  card: (lead: boolean) =>
    cx(
      "cv-wcard @container relative flex overflow-hidden rounded-[28px] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)] hover:shadow-[inset_0_0_0_1px_rgba(217,185,138,.45),0_30px_60px_-40px_rgba(0,0,0,.6)]",
      lead
        ? "wlead min-h-[520px] flex-col justify-end gap-7 bg-[#0F2624] p-0 [&_.wbody]:relative [&_.wbody]:z-1 [&_.wbody]:gap-3 [&_.wbody]:p-8 [&_h3]:text-[clamp(28px,6.6cqi,38px)] max-[960px]:min-h-[440px]"
        : "flex-1 items-start gap-[22px] bg-[color-mix(in_oklab,#fff_6%,transparent)] px-8 py-[30px] hover:bg-[color-mix(in_oklab,#fff_10%,transparent)] [&_.wbody]:relative [&_.wbody]:z-1 [&_.wbody]:max-w-[72%] max-[960px]:flex-col max-[960px]:gap-4 max-[960px]:[&_.wbody]:max-w-none",
    ),
  body: "wbody flex min-w-0 flex-col gap-2.5",
  title: "text-[clamp(25px,6.4cqi,32px)] leading-[1.1]",
  text: "text-[15.5px] leading-[1.65] text-mist",
  bar: "wbar absolute right-8 bottom-0 left-8 h-0.5 origin-left rounded-[2px] bg-[linear-gradient(90deg,var(--gold),rgba(217,185,138,.15))]",
  list: "wlist flex flex-col gap-4",
  /** Lead card photo, under a dark fade. */
  leadMedia: "img still wlead-media absolute inset-0 z-0 after:bg-[linear-gradient(180deg,rgba(15,38,36,0)_20%,rgba(15,38,36,.55)_50%,#0F2624_92%)]",
  /** List card photo on the right; its opacity lives in home-motion.css, which brightens it on hover. */
  sidePhoto: "img still wside absolute top-0 right-0 bottom-0 z-0 w-[38%] [mask:linear-gradient(90deg,transparent,#000_70%)] max-[960px]:w-[45%]",
};

/** Home: featured treatment cards. */
export const featured = {
  grid: "grid grid-cols-3 gap-4 max-[640px]:grid-cols-1 min-[641px]:max-[960px]:grid-cols-2",
  card: "cv-fcard group/fc @container flex animate-[cvRise_.6s_cubic-bezier(.2,.8,.2,1)_both] flex-col overflow-hidden rounded-[26px] bg-white text-ink no-underline shadow-[inset_0_0_0_1.5px_var(--mint-2)] hover:text-ink hover:shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--teal)_55%,transparent),0_30px_56px_-34px_rgba(15,38,36,.5)]",
  media: "fi img relative h-[170px]",
  body: "flex flex-1 flex-col gap-2.5 px-6 pt-[22px] pb-6",
  kicker: "text-[12px] font-semibold tracking-[.1em] text-teal uppercase",
  title: "text-[clamp(26px,9cqi,32px)] leading-[1.08]",
  text: "text-[14.5px] leading-[1.6] text-muted",
  more: "fa mt-auto inline-flex items-center gap-2.5 pt-2 text-[14.5px] font-semibold",
  arrow: "grid size-10 place-items-center rounded-full bg-mint group-hover/fc:bg-gold",
  pill: "bg-white aria-[pressed=false]:hover:bg-line aria-pressed:bg-ink",
};

/** Treatments hub: dark "Body & Face Contouring" bar under the bento, and the concern quick links. */
export const contouringBar =
  "cv-bfc group/bfc col-span-full flex items-center justify-between gap-4 rounded-[22px] bg-ink px-6 py-[18px] text-[15px] text-mist no-underline transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--ink)_80%,var(--teal))] hover:text-white [&_b]:font-semibold [&_b]:text-white";
export const contouringArrow = "bfc-arrow grid size-[42px] flex-none place-items-center rounded-full bg-gold text-ink";
export const quickRow = "flex flex-wrap items-center gap-2";
export const quickLink =
  "rounded-full bg-white px-[15px] py-[9px] text-[14px] font-medium text-ink no-underline shadow-[inset_0_0_0_1.5px_var(--mint-2)] transition-[background-color,box-shadow] duration-[250ms] hover:bg-mint hover:text-ink hover:shadow-[inset_0_0_0_1.5px_var(--teal)]";
