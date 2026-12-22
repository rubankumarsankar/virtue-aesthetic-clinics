/**
 * Shared Tailwind class sets for the category hub sections.
 * Breakpoints mirror the rest of the site (1100 / 960 / 640 px) via max-[…] variants.
 */

type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values. */
export const cx = (...classes: ClassValue[]): string => classes.filter(Boolean).join(" ");

/** Every hub section: lands below the sticky header + section bar when jumped to. */
export const section = "scroll-mt-16";

/** Kicker + heading stack. */
export const head = "flex flex-col gap-[18px]";

/** Section heading (keeps the global `.h2` class for its mobile size). */
export const h2 = "h2 text-[clamp(40px,4.6vw,64px)] leading-[1.02] font-normal tracking-[-.025em] [&_em]:text-gold [&_em]:italic";

/** Supporting paragraph beside a heading (colour is set per use). */
export const sub = "max-w-[460px] text-[17px] leading-[1.7]";

/** Heading on the left, supporting copy on the right; stacks on tablets. */
export const splitHead = "grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-end gap-12 max-[960px]:grid-cols-[minmax(0,1fr)]";

/** Large editorial sentence in the display face. */
export const statement = "font-display text-[clamp(24px,2.4vw,34px)] leading-[1.3] font-normal tracking-[-.015em] text-pretty text-ink";

/** Text link with a gold underline that shortens on hover. */
export const textLink = cx(
  "inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-ink no-underline",
  "bg-[linear-gradient(var(--gold),var(--gold))] bg-[length:100%_1.5px] bg-[left_bottom] bg-no-repeat",
  "transition-[background-size,color] duration-[450ms] ease-out-soft",
  "hover:bg-[length:40%_1.5px] hover:text-teal",
  "[&_svg]:transition-transform [&_svg]:duration-[350ms] hover:[&_svg]:translate-x-[3px] hover:[&_svg]:translate-y-[2px]",
);

/** Focus ring used on interactive elements in these sections. */
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";
