/**
 * Tailwind class sets for the hub building blocks: hero variants, cards, assessment, closing CTA and the
 * concern table. Hover lifts and photo zooms on cards that also scroll-reveal stay in styles/motion.css
 * (hook names hb-chs, hb-arow, hb-svc, hb-cta-card): see the note there.
 */

type ClassValue = string | false | null | undefined;
export const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

const oneColumn = "max-[960px]:grid-cols-[minmax(0,1fr)]";

export const hb = {
  crumbs:
    "flex flex-wrap items-center gap-1.5 text-[14px] text-[#5F7471] [&_a]:inline-flex [&_a]:min-h-6 [&_a]:items-center [&_a]:text-[#5F7471] [&_a]:underline-offset-[3px] [&_[aria-current]]:font-medium [&_[aria-current]]:text-ink",
  lead: "flex flex-col gap-[18px] text-[18px] leading-[1.75] text-muted [&>p:first-child]:font-medium [&>p:first-child]:text-ink",

  grid3: "grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1",
  grid2: "grid grid-cols-2 gap-5 max-[640px]:grid-cols-1",

  /** Info card; `ring` outlines it on white sections. */
  card: (ring?: boolean) =>
    cx(
      "hb-chs flex flex-col gap-3 rounded-[28px] bg-white p-8 hover:shadow-[0_30px_60px_-36px_rgba(23,53,50,.45)]",
      ring && "shadow-[inset_0_0_0_1.5px_var(--mint-2)]",
    ),
  cardTitle: "text-[26px] leading-[1.25] font-normal",
  cardText: "text-[15px] leading-[1.65] text-muted",
  cardList: "m-0 mt-1 flex list-none flex-col gap-2.5 p-0",
  cardListItem:
    "relative pl-[22px] text-[15px] leading-[1.55] text-muted before:absolute before:top-2 before:left-0 before:size-2 before:rounded-full before:bg-gold before:content-[''] [&_b]:font-semibold [&_b]:text-ink",

  svc: {
    card: "hb-svc flex flex-col overflow-hidden rounded-[28px] bg-white text-ink no-underline animate-[hbCardIn_.6s_cubic-bezier(.2,.8,.2,1)_both] hover:text-ink hover:shadow-[0_36px_60px_-36px_rgba(23,53,50,.5)]",
    media: "img hb-svc-media relative aspect-[16/10] h-auto max-h-[260px]",
    tag: "absolute top-4 left-4 z-3 rounded-full bg-[rgba(255,255,255,.9)] px-3 py-1.5 text-[12px] font-semibold text-ink",
    body: "flex grow flex-col gap-2.5 px-[26px] pt-6 pb-[26px] [&_h3]:text-[23px] [&_h3]:font-semibold [&_p]:text-[14.5px] [&_p]:leading-[1.6] [&_p]:text-muted",
    link: "hb-slink mt-auto inline-flex items-center gap-2 pt-1 text-[14.5px] font-semibold text-teal",
  },

  assess: {
    grid: cx("grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-16", oneColumn, "max-[960px]:gap-8"),
    visual: "relative h-[560px] max-[960px]:h-[440px] max-[640px]:h-[360px]",
    media: "img absolute inset-[0_70px_70px_0] rounded-[32px] max-[640px]:inset-[0_40px_60px_0]",
    badge:
      "absolute right-0 bottom-0 z-3 grid size-[250px] place-items-center rounded-full border-10 border-white bg-ink max-[960px]:size-[190px] max-[640px]:size-40 max-[640px]:border-6",
    lens: "absolute inset-[18px] animate-[spin_24s_linear_infinite] rounded-full border-[1.5px] border-dashed border-[rgba(217,185,138,.6)]",
    badgeText:
      "relative px-10 text-center font-display text-[22px] leading-[1.25] font-normal text-white max-[960px]:px-[26px] max-[960px]:text-[15px]",
    row: "hb-arow group/arow flex items-start gap-5 rounded-[22px] bg-mint px-[22px] py-5 hover:bg-ink hover:text-white",
    rowTitle: "text-[24px] leading-[1.2] font-normal",
    rowText: "text-[15px] leading-[1.6] text-muted transition-colors duration-[400ms] group-hover/arow:text-mist",
  },

  cta: {
    wrap: "px-4 pb-4 max-[640px]:px-2.5",
    panel: cx(
      "group/cta relative isolate overflow-hidden rounded-[48px] p-[clamp(48px,7vw,96px)] text-white shadow-[0_34px_90px_-58px_rgba(15,38,36,.9)]",
      "bg-[linear-gradient(135deg,var(--ink)_0%,#24504B_58%,var(--teal)_100%)]",
      "before:absolute before:inset-0 before:z-[-1] before:bg-[linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] before:bg-size-[64px_64px] before:opacity-[.16] before:content-[''] before:[mask-image:linear-gradient(90deg,#000,transparent_70%)]",
      "max-[960px]:rounded-[36px] max-[960px]:px-9 max-[960px]:py-16 max-[640px]:rounded-[28px] max-[640px]:px-[22px] max-[640px]:py-12",
    ),
    glow: "pointer-events-none absolute -top-[270px] -right-[230px] z-[-1] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(217,185,138,.28),rgba(217,185,138,0)_68%)]",
    mark: "pointer-events-none absolute -right-7 -bottom-[84px] z-[-1] rotate-[-7deg] font-display text-[340px] leading-[.8] font-normal text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.1)] max-[960px]:text-[280px] max-[640px]:hidden",
    grid: cx("relative grid grid-cols-[minmax(0,1.15fr)_minmax(360px,.85fr)] items-center gap-[clamp(42px,7vw,96px)]", oneColumn, "max-[960px]:gap-[42px]"),
    copy: "flex max-w-[760px] flex-col items-start gap-6 max-[960px]:max-w-[720px] max-[640px]:gap-[19px]",
    kicker: "flex items-center gap-3.5 text-[12px] tracking-[.14em] text-gold uppercase [&_b]:font-semibold",
    title: "max-w-[780px] text-[clamp(44px,5.2vw,76px)] leading-[.98] text-balance text-white max-[640px]:text-[clamp(39px,12vw,54px)]",
    text: "max-w-[660px] text-[clamp(17px,1.35vw,20px)] leading-[1.72] text-pretty text-mist",
    extra: "text-[15px] font-semibold text-white underline-offset-[6px]",
    card: cx(
      "hb-cta-card relative flex flex-col gap-5 rounded-[28px] bg-[rgba(238,244,242,.96)] p-8 text-ink shadow-[0_28px_70px_-40px_rgba(0,0,0,.7),inset_0_0_0_1px_rgba(255,255,255,.8)]",
      "motion-safe:group-hover/cta:shadow-[0_38px_80px_-42px_rgba(0,0,0,.78),inset_0_0_0_1px_rgba(255,255,255,.8)]",
      "before:absolute before:top-0 before:right-8 before:left-8 before:h-[3px] before:rounded-[0_0_99px_99px] before:bg-[linear-gradient(90deg,var(--gold),rgba(217,185,138,0))] before:content-['']",
      "max-[640px]:rounded-[22px] max-[640px]:px-5 max-[640px]:py-[26px]",
    ),
    cardKicker: "text-[12px] font-bold tracking-[.14em] text-teal uppercase",
    cardTitle: "font-display text-[clamp(27px,2.2vw,34px)] leading-[1.08] font-normal text-balance",
    list: "m-0 flex list-none flex-col gap-[11px] px-0 pt-1 pb-0.5",
    item: "flex items-center gap-[11px] text-[14px] font-semibold text-[#34514E]",
    tick: "grid size-[25px] flex-none place-items-center rounded-full bg-line text-ink",
    actions:
      "flex flex-wrap gap-2.5 pt-1 [&_.btn]:whitespace-nowrap max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:[&_.btn]:w-full max-[640px]:[&_.btn]:justify-between",
    ghost: "bg-transparent px-[22px] py-0 text-ink shadow-[inset_0_0_0_1.5px_#9CB8B3] hover:bg-ink hover:text-white hover:shadow-none",
    note: "text-[12px] leading-[1.5] text-[#627A77]",
  },

  concern: {
    tools: "flex flex-wrap items-center justify-between gap-3",
    search:
      "relative flex-[0_1_420px] [&_svg]:absolute [&_svg]:top-1/2 [&_svg]:left-[18px] [&_svg]:-mt-[9px] [&_svg]:text-[#5F7471]",
    input:
      "min-h-[54px] w-full rounded-2xl border-[1.5px] border-line bg-white py-3.5 pr-[18px] pl-12 font-body text-[16px] leading-[normal] font-normal text-ink outline-none transition-[border-color,box-shadow] duration-[250ms] focus:border-teal focus:shadow-[0_0_0_4px_rgba(49,104,99,.14)]",
    table:
      "w-full border-separate border-spacing-0 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-45px_rgba(23,53,50,.45)] max-[960px]:block",
    head: "max-[960px]:hidden",
    th: "bg-ink px-6 py-[18px] text-left font-body text-[13px] leading-[normal] font-semibold tracking-[.08em] text-gold uppercase",
    body: "max-[960px]:block",
    row: "animate-[hbCardIn_.45s_cubic-bezier(.2,.8,.2,1)_both] [&:hover>td]:bg-[#F6FAF9] max-[960px]:block max-[960px]:w-full max-[960px]:border-t-8 max-[960px]:border-mint max-[960px]:py-2",
    /** `concern`: the first column, set in the display face. */
    td: (concern = false) =>
      cx(
      "border-t border-mint px-6 py-[18px] align-top transition-[background] duration-[250ms]",
      concern ? "w-[32%] font-display text-[21px] leading-[normal] font-normal text-ink" : "text-[15px]",
      "max-[960px]:block max-[960px]:w-full max-[960px]:border-0 max-[960px]:px-5 max-[960px]:py-2",
      "max-[960px]:before:mb-1.5 max-[960px]:before:block max-[960px]:before:text-[12px] max-[960px]:before:font-semibold max-[960px]:before:tracking-[.08em] max-[960px]:before:text-[#5F7471] max-[960px]:before:uppercase max-[960px]:before:content-[attr(data-label)]",
    ),
    start: (live: boolean) =>
      cx(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[14px] font-semibold no-underline transition-[background] duration-[250ms]",
        live ? "bg-teal text-white hover:bg-ink hover:text-white" : "cursor-default bg-mint text-ink",
      ),
    related:
      "flex flex-wrap gap-1.5 [&_a]:rounded-full [&_a]:bg-mint [&_a]:px-3 [&_a]:py-1.5 [&_a]:text-[14px] [&_a]:text-ink [&_a]:no-underline [&_a]:transition-all [&_a]:duration-[250ms] [&_a:hover]:bg-line",
    off: "rounded-full border border-dashed border-[#C4D8D4] px-3 py-1.5 text-[13.5px] font-medium text-[#5F7471]",
    none: "text-[#8A9B98]",
    empty: "mt-4 rounded-[20px] bg-white p-7 text-center text-[#5F7471]",
  },
} as const;

/** Hero layouts (HubHero) and the treatments-hub bento. */
export const hx = {
  split: "grid grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] items-center gap-[clamp(32px,5vw,72px)] max-[960px]:grid-cols-[minmax(0,1fr)]!",
  fill: "absolute inset-0",
  revline: (onDark?: boolean) =>
    cx("flex flex-wrap items-center gap-1.5 text-[13.5px] leading-[1.6]", onDark ? "text-mist [&_a]:text-white" : "text-[#5F7471]"),
  revDot: "mr-1 size-2 rounded-full bg-teal shadow-[0_0_0_4px_rgba(49,104,99,.15)]",
  onDarkButton: "bg-transparent text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.55)] hover:bg-[rgba(255,255,255,.1)] hover:text-white [&_.bi]:bg-white [&_.bi]:text-ink",

  /* split (default): wide photo with two floating cards */
  hero: cx("grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] items-end gap-14", oneColumn, "max-[960px]:gap-8"),
  visual: "relative aspect-video max-[640px]:aspect-[3/2]",
  visualMedia: "absolute inset-0 rounded-[40px]",
  float: (bottom: boolean) =>
    cx(
      "absolute z-3 flex animate-[bob_6s_ease-in-out_infinite] rounded-[20px] px-5 py-4 shadow-[0_24px_48px_-20px_rgba(23,53,50,.45)] backdrop-blur-[10px]",
      bottom
        ? "-bottom-7 left-10 flex-row items-center gap-3 bg-ink text-white [animation-delay:-3s] max-[960px]:left-4"
        : "-top-7 right-10 flex-col gap-1 bg-[rgba(255,255,255,.92)] max-[960px]:right-4",
    ),
  floatKicker: "text-[12px] font-semibold tracking-[.1em] text-teal uppercase",
  floatTitle: "font-display text-[22px] leading-[normal] font-normal tracking-[-.01em]",
  floatDot: "grid size-9 flex-none place-items-center rounded-full bg-gold text-ink",

  /* full: full-bleed photo, shade, glass cards */
  full: "relative isolate flex min-h-[640px] items-end overflow-hidden rounded-[40px] max-[960px]:min-h-0 max-[960px]:flex-col max-[960px]:bg-[#0f2624]",
  fullBg: "absolute inset-0 -z-2 max-[960px]:relative max-[960px]:inset-auto max-[960px]:z-0 max-[960px]:aspect-[2/1] max-[960px]:w-full",
  shade: "absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(15,38,36,.45)_0%,rgba(15,38,36,.5)_40%,rgba(15,38,36,.9)_100%)] max-[960px]:hidden",
  fullInner: "relative flex w-full flex-wrap items-end justify-between gap-10 p-14 text-white max-[960px]:p-7",
  glass: "rounded-3xl border border-[rgba(255,255,255,.22)] bg-[color-mix(in_oklab,#fff_10%,transparent)] px-6 py-[22px] text-white backdrop-blur-[14px]",
  glassKicker: "text-[12px] font-semibold tracking-[.12em] text-gold uppercase",
  glassText: "mt-1.5 font-display text-[22px] leading-[1.25] font-normal",

  /* dark: grid background, scanning photo, spec chips */
  dark: "relative isolate overflow-hidden rounded-[40px] bg-[#0F2624] text-white",
  darkGrid:
    "absolute inset-0 -z-1 bg-[linear-gradient(color-mix(in_oklab,var(--gold)_8%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--gold)_8%,transparent)_1px,transparent_1px)] bg-size-[48px_48px]",
  darkInner: "relative p-[clamp(28px,5vw,64px)] max-[960px]:p-7",
  scanPhoto: "relative min-h-[420px] overflow-hidden rounded-[28px] max-[960px]:min-h-[320px]",
  scan: "absolute right-0 left-0 z-2 h-[3px] animate-[hxScan_3.6s_cubic-bezier(.45,0,.55,1)_infinite] bg-[linear-gradient(90deg,transparent,var(--gold)_30%,#fff_50%,var(--gold)_70%,transparent)] shadow-[0_0_24px_6px_rgba(217,185,138,.5)]",
  specs: "grid grid-cols-3 gap-2.5 max-[640px]:grid-cols-1",
  spec: "flex flex-col gap-0.5 rounded-2xl border border-[rgba(255,255,255,.14)] bg-[rgba(255,255,255,.04)] px-4 py-3.5",
  specLabel: "text-[12px] tracking-[.1em] text-gold uppercase",
  specValue: "font-display text-[21px] leading-[normal] font-normal text-white",

  /* mosaic: arch + photos, marquee of groups */
  mosaic:
    "relative grid grid-cols-2 grid-rows-[240px_240px] gap-3.5 max-[960px]:grid-rows-[clamp(150px,42vw,240px)_clamp(100px,29vw,200px)] max-[640px]:[&_.cv-badge]:hidden",
  tile: (arch?: boolean) => cx("relative overflow-hidden", arch ? "row-span-2 rounded-[999px_999px_26px_26px]" : "rounded-[26px]"),
  marquee: "mt-7 flex overflow-hidden border-y border-line",
  track: "flex w-full flex-wrap items-center justify-center",
  group:
    "flex items-center gap-[26px] px-4 py-3 font-display text-[22px] leading-[normal] font-normal whitespace-normal text-ink after:size-[7px] after:rounded-full after:bg-gold after:content-['']",

  /* orbit: arch photo inside a turning ring of concern labels */
  orbitWrap: "relative m-10 h-[560px] max-[960px]:m-0 max-[960px]:h-[440px] max-[640px]:h-[380px]",
  orbit:
    "absolute -inset-9 z-2 animate-[spin_60s_linear_infinite] rounded-full border-[1.5px] border-dashed border-[color-mix(in_oklab,var(--teal)_32%,transparent)] max-[960px]:hidden",
  orbitLabel:
    "absolute animate-[spin_60s_linear_infinite_reverse] rounded-full bg-white px-3.5 py-[9px] font-body text-[13px] leading-[normal] font-semibold whitespace-nowrap text-ink shadow-[0_14px_30px_-14px_rgba(23,53,50,.45)]",
  orbitPhoto: "absolute inset-[30px_60px] rounded-[999px_999px_36px_36px] max-[640px]:inset-[0_24px]",

  /* treatments hub bento */
  bento:
    "relative grid grid-cols-12 grid-rows-[230px_230px_auto] gap-4 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:grid-rows-none max-[960px]:[&>*]:col-span-full! max-[960px]:[&>*]:row-auto!",
  bentoPhoto: "col-span-5 row-span-2 rounded-[36px] max-[960px]:h-[280px]",
  bentoTiles:
    "col-span-7 row-span-2 grid grid-cols-2 grid-rows-2 gap-4 [&_.cv-tile]:min-h-0 [&_.tf]:font-display [&_.tf]:text-[26px] [&_.tf]:leading-[1.1] [&_.tf]:font-normal max-[640px]:grid-cols-[minmax(0,1fr)] max-[640px]:grid-rows-none max-[640px]:[&_.cv-tile]:min-h-[170px]",
} as const;
