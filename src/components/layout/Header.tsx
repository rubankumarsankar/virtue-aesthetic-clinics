"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import BookButton from "@/components/booking/BookButton";
import { ArrowRight, ChevronDown, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { bodyContouringGroup, mainNav, megaCategories, treatmentsHub } from "@/data/navigation";
import { track } from "@/lib/track";

type ClassValue = string | false | null | undefined;
const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

/** Real routes get the "current page" pill; home-page anchors ("/#about") never do. */
const isCurrent = (href: string, pathname: string) => {
  if (href.includes("#")) return false;
  const h = href.replace(/\/+$/, "") || "/";
  if (h === "/") return pathname === "/";
  return pathname === h || pathname.startsWith(`${h}/`);
};

/* ---- Tailwind class sets ---- */
/** Scroll-driven (browsers with scroll timelines): the header firms up and the logo tightens over the first 160px. */
const headerClass = cx(
  "sticky top-0 z-50 bg-white/86 shadow-[0_0_0_transparent] backdrop-blur-[16px]",
  "supports-[animation-timeline:scroll()]:[animation-name:chCondense] supports-[animation-timeline:scroll()]:[animation-timing-function:linear] supports-[animation-timeline:scroll()]:[animation-fill-mode:both] supports-[animation-timeline:scroll()]:[animation-timeline:scroll(root)] supports-[animation-timeline:scroll()]:[animation-range:0_160px]",
);
const logoImg = cx(
  "block h-12 w-auto origin-left transition-[scale] duration-[400ms] max-[960px]:h-10 max-[400px]:h-[34px]",
  "supports-[animation-timeline:scroll()]:[animation-name:chLogo] supports-[animation-timeline:scroll()]:[animation-timing-function:linear] supports-[animation-timeline:scroll()]:[animation-fill-mode:both] supports-[animation-timeline:scroll()]:[animation-timeline:scroll(root)] supports-[animation-timeline:scroll()]:[animation-range:0_160px]",
);
/** Nav pill: drops in on load, its items follow one by one ("backwards" fill so nothing becomes a containing block afterwards). */
const navPill = cx(
  "flex animate-[chDrop_.8s_.1s_cubic-bezier(.2,.8,.2,1)_backwards] items-center gap-1 rounded-full bg-mint p-1.5 max-[960px]:hidden",
  "[&>*]:animate-[chItem_.6s_cubic-bezier(.2,.8,.2,1)_backwards] [&>:nth-child(1)]:[animation-delay:.18s] [&>:nth-child(2)]:[animation-delay:.24s] [&>:nth-child(3)]:[animation-delay:.3s]",
  "[&>:nth-child(4)]:[animation-delay:.36s] [&>:nth-child(5)]:[animation-delay:.42s] [&>:nth-child(6)]:[animation-delay:.48s]",
);
const navLink =
  "relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-medium no-underline transition-[background-color] duration-300 [&_svg]:transition-transform [&_svg]:duration-[350ms] [&_svg]:ease-out-soft";
/** Sand dot that grows under a plain nav link on hover. */
const navDot =
  "after:absolute after:bottom-[5px] after:left-1/2 after:-ml-[2.5px] after:size-[5px] after:scale-0 after:rounded-full after:bg-gold after:transition-[scale] after:duration-[350ms] after:ease-out-soft after:content-[''] hover:after:scale-100";
/** Mega menu panel; "open" classes apply on hover/focus of the wrapper unless a click just closed it. */
const panelBase = cx(
  "pointer-events-none invisible absolute inset-x-0 top-full z-60 mx-auto w-[min(1216px,calc(100%-64px))] -translate-y-3.5 rounded-b-[32px] border border-t-0 border-line bg-white px-10 pt-9 opacity-0 shadow-[0_40px_80px_-40px_rgba(23,53,50,.45)]",
  "[transition:opacity_.4s_cubic-bezier(.2,.8,.2,1),translate_.4s_cubic-bezier(.2,.8,.2,1),visibility_0s_linear_.4s]",
);
const panelOpen =
  "group-hover/mm:pointer-events-auto group-hover/mm:visible group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:0s] group-focus-within/mm:pointer-events-auto group-focus-within/mm:visible group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:0s]";
const cascadeBase = "translate-y-3 opacity-0 transition-[opacity,translate] duration-[450ms] ease-out-soft";
const cascadeOpen = [
  "group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:.06s] group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:.06s]",
  "group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:.12s] group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:.12s]",
  "group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:.18s] group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:.18s]",
  "group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:.24s] group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:.24s]",
] as const;
const barBase = "flex translate-y-3 items-center justify-between gap-4 border-t border-line pt-5 pb-6 opacity-0 [transition:opacity_.45s,translate_.55s_cubic-bezier(.2,.8,.2,1)]";
const barOpen =
  "group-hover/mm:translate-y-0 group-hover/mm:opacity-100 group-hover/mm:[transition-delay:.3s] group-focus-within/mm:translate-y-0 group-focus-within/mm:opacity-100 group-focus-within/mm:[transition-delay:.3s]";
const mobileLink =
  "flex min-h-[52px] items-center font-display text-[28px] font-semibold tracking-[-.02em] text-white no-underline hover:text-white aria-[current=page]:text-gold";
const accLink =
  "flex min-h-12 flex-col justify-center border-l border-white/18 py-1.5 pr-0 no-underline aria-[current=page]:border-l-gold aria-[current=page]:text-gold";

export default function Header() {
  const pathname = usePathname();
  // The mobile menu remembers the page it was opened on, so it closes itself on navigation.
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const menuOpen = menuOpenedOn === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const [megaHover, setMegaHover] = useState(false);
  const [megaFocus, setMegaFocus] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpenedOn(null);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [menuOpen]);

  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  // After a mega-menu click the pointer is still over the panel; keep it shut until the pointer leaves.
  const [megaSuppressed, setMegaSuppressed] = useState(false);

  const setMenuOpen = (open: boolean) => {
    setMenuOpenedOn(open ? pathname : null);
    // On a treatments page, open the category list so the current category is visible.
    setTreatmentsOpen(open && isCurrent(treatmentsHub.href, pathname));
  };

  const closeMega = () => {
    setMegaSuppressed(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  const onMegaKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") closeMega();
  };

  const megaOpen = !megaSuppressed;

  return (
    <header className={headerClass}>
      <div className="wrap flex h-[84px] items-center justify-between gap-5 max-[960px]:px-5 max-[400px]:gap-3 max-[400px]:px-4">
        <Link
          href="/"
          aria-label="Virtue Aesthetic Clinic home"
          className="flex flex-none animate-[chSlideL_.8s_cubic-bezier(.2,.8,.2,1)_backwards] items-center no-underline"
        >
          <Image src="/images/brand/logo.png" alt="Virtue Aesthetic Clinic" width={180} height={104} loading="eager" className={logoImg} />
        </Link>

        <nav className={navPill} aria-label="Main">
          {mainNav.map((item) => {
            const current = isCurrent(item.href, pathname);
            if (item.label !== "Treatments") {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cx(navLink, current ? "bg-ink text-white hover:text-white" : cx("text-ink hover:bg-white hover:text-ink", navDot))}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <div
                key={item.label}
                className="group/mm static"
                onMouseEnter={() => setMegaHover(true)}
                onMouseLeave={() => {
                  setMegaHover(false);
                  setMegaSuppressed(false);
                }}
                onFocus={() => setMegaFocus(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setMegaFocus(false);
                }}
                onKeyDown={onMegaKeyDown}
              >
                <Link
                  href={item.href}
                  aria-expanded={megaOpen && (megaHover || megaFocus)}
                  aria-controls="treatment-categories"
                  aria-current={current ? "page" : undefined}
                  onFocus={() => setMegaSuppressed(false)}
                  className={cx(
                    navLink,
                    // invisible bridge so the pointer can travel down to the panel without it closing
                    "after:absolute after:-inset-x-3 after:top-full after:h-[30px] after:content-['']",
                    current ? "bg-ink text-white hover:text-white" : cx("text-ink hover:text-ink", !megaOpen && "hover:bg-white"),
                    megaOpen &&
                      "group-hover/mm:bg-ink group-hover/mm:text-white group-focus-within/mm:bg-ink group-focus-within/mm:text-white group-hover/mm:[&_svg]:rotate-180 group-focus-within/mm:[&_svg]:rotate-180",
                  )}
                >
                  Treatments <ChevronDown />
                </Link>

                <div id="treatment-categories" role="region" aria-label="Treatment categories" className={cx(panelBase, megaOpen && panelOpen)}>
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-10 pb-7">
                    <div className="flex flex-col gap-2.5 pt-1.5">
                      <p className="font-display text-[30px] leading-[1.05] font-semibold tracking-[-.035em] text-ink">Explore Treatments</p>
                      <p className="text-[15px] leading-[1.6] text-muted">Select a category to explore its services.</p>
                    </div>
                    <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
                      {megaCategories.map((c, i) => {
                        const here = isCurrent(c.href, pathname);
                        return (
                          <li key={c.title} className={cx(cascadeBase, megaOpen && cascadeOpen[i % cascadeOpen.length])}>
                            <Link
                              href={c.href}
                              aria-current={here ? "page" : undefined}
                              onClick={() => {
                                track("mega_menu_category_click", { category: c.title });
                                closeMega();
                              }}
                              className={cx(
                                "group/cat flex flex-col gap-1.5 rounded-[20px] px-[22px] py-5 text-ink no-underline transition-[background-color,translate] duration-300 hover:-translate-y-[3px] hover:bg-mint hover:text-ink focus-visible:bg-mint",
                                here && "bg-mint shadow-[inset_0_0_0_1.5px_#B9D3CD]",
                              )}
                            >
                              <span className={cx("font-display text-[20px] leading-[1.2] font-semibold tracking-[-.02em]", here ? "text-teal" : "text-ink")}>
                                {c.title}
                                {here && (
                                  <span className="ml-2.5 inline-flex -translate-y-0.5 items-center rounded-full bg-ink px-2.5 py-1 align-middle font-body text-[12px] leading-none font-semibold tracking-[.12em] text-gold uppercase">
                                    You are here
                                  </span>
                                )}
                              </span>
                              <span className="text-[14px] leading-[1.55] text-muted">{c.description}</span>
                              <span className="inline-flex items-center gap-1.5 pt-1 text-[14px] font-semibold text-teal [&_span]:inline-block [&_span]:transition-transform [&_span]:duration-[350ms] [&_span]:ease-out-soft group-hover/cat:[&_span]:translate-x-1 group-focus-visible/cat:[&_span]:translate-x-1">
                                View services <span aria-hidden="true">→</span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className={cx(barBase, megaOpen && barOpen)}>
                    <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5 text-[14px] text-muted" role="group" aria-labelledby="mm-bfc-label">
                      <span id="mm-bfc-label" className="text-[12px] font-semibold tracking-[.1em] text-teal uppercase">
                        {bodyContouringGroup.label}
                      </span>
                      <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
                        {bodyContouringGroup.links.map((l) => {
                          const here = isCurrent(l.href, pathname);
                          return (
                            <li key={l.label}>
                              <Link
                                href={l.href}
                                aria-current={here ? "page" : undefined}
                                onClick={() => {
                                  track("mega_menu_category_click", { category: l.label });
                                  closeMega();
                                }}
                                className={cx(
                                  "inline-flex min-h-10 items-center rounded-full border px-3.5 font-medium no-underline transition-[background-color,border-color] duration-[250ms]",
                                  here
                                    ? "border-ink bg-ink text-white hover:text-white"
                                    : "border-line text-ink hover:border-[#B9D3CD] hover:bg-mint hover:text-ink focus-visible:border-[#B9D3CD] focus-visible:bg-mint",
                                )}
                              >
                                {l.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <Link
                      href={treatmentsHub.href}
                      onClick={() => {
                        track("view_all_treatments_click", { location: "mega_menu" });
                        closeMega();
                      }}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mint px-5 text-[14px] font-semibold text-ink no-underline transition-[background-color,color] duration-300 hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white"
                    >
                      {treatmentsHub.label} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex animate-[chSlideR_.8s_.2s_cubic-bezier(.2,.8,.2,1)_backwards] items-center gap-2.5">
          {/* soft sheen sweeps across the book button on hover */}
          <BookButton
            className="relative overflow-hidden max-[960px]:hidden after:pointer-events-none after:absolute after:inset-0 after:-translate-x-[120%] after:bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,.28)_50%,transparent_65%)] after:transition-[translate] after:duration-[800ms] after:ease-out-soft after:content-[''] hover:after:translate-x-[120%]"
            trackLocation="header"
          />
          <button
            type="button"
            ref={toggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-ink text-white max-[960px]:inline-flex"
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="flex max-h-[calc(100dvh-84px)] animate-[fade_.4s_both] flex-col gap-5 overflow-y-auto bg-ink px-8 pt-4 pb-8 max-[960px]:px-5 max-[400px]:px-4"
        >
          <nav aria-label="Mobile">
            <ul className="m-0 flex list-none flex-col p-0 [&>li]:animate-[chItem_.5s_cubic-bezier(.2,.8,.2,1)_backwards] [&>li:nth-child(1)]:[animation-delay:.05s] [&>li:nth-child(2)]:[animation-delay:.1s] [&>li:nth-child(3)]:[animation-delay:.15s] [&>li:nth-child(4)]:[animation-delay:.2s] [&>li:nth-child(5)]:[animation-delay:.25s] [&>li:nth-child(n+6)]:[animation-delay:.3s]">
              {mainNav.map((item) => {
                const current = isCurrent(item.href, pathname);
                if (item.label !== "Treatments") {
                  return (
                    <li key={item.label}>
                      <Link href={item.href} className={mobileLink} aria-current={current ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={item.label}>
                    <div className="flex items-center justify-between gap-3">
                      <Link href={item.href} className={mobileLink} aria-current={current ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                        Treatments
                      </Link>
                      <button
                        type="button"
                        aria-expanded={treatmentsOpen}
                        aria-controls="mobile-treatments"
                        aria-label={treatmentsOpen ? "Hide treatment categories" : "Show treatment categories"}
                        onClick={() => setTreatmentsOpen((o) => !o)}
                        className={cx(
                          "grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-transparent text-white [&_svg]:transition-transform [&_svg]:duration-[350ms] [&_svg]:ease-out-soft",
                          treatmentsOpen && "[&_svg]:rotate-180",
                        )}
                      >
                        <ChevronDown size={18} />
                      </button>
                    </div>
                    <div
                      id="mobile-treatments"
                      className={cx("grid transition-[grid-template-rows] duration-[400ms] ease-out-soft", treatmentsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                    >
                      <ul className="m-0 flex list-none flex-col overflow-hidden py-0 pr-0 pl-1">
                        {megaCategories.map((c) => (
                          <li key={c.title}>
                            <Link
                              href={c.href}
                              aria-current={isCurrent(c.href, pathname) ? "page" : undefined}
                              onClick={() => {
                                track("mega_menu_category_click", { category: c.title, location: "mobile_menu" });
                                setMenuOpen(false);
                              }}
                              className={cx(accLink, "pl-4 text-[16px] font-medium text-line hover:text-white")}
                            >
                              {c.title}
                            </Link>
                          </li>
                        ))}
                        <li className="pt-2.5 pb-1">
                          <span
                            className="block border-l border-white/18 pb-1 pl-4 text-[12px] font-semibold tracking-[.1em] text-[#8FB0AA] uppercase"
                            id="mnav-bfc-label"
                          >
                            {bodyContouringGroup.label}
                          </span>
                          <ul className="m-0 list-none p-0" aria-labelledby="mnav-bfc-label">
                            {bodyContouringGroup.links.map((l) => (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  aria-current={isCurrent(l.href, pathname) ? "page" : undefined}
                                  onClick={() => {
                                    track("mega_menu_category_click", { category: l.label, location: "mobile_menu" });
                                    setMenuOpen(false);
                                  }}
                                  className={cx(accLink, "pl-7 text-[15px] font-medium text-line hover:text-white")}
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li>
                          <Link
                            href={treatmentsHub.href}
                            onClick={() => {
                              track("view_all_treatments_click", { location: "mobile_menu" });
                              setMenuOpen(false);
                            }}
                            className={cx(accLink, "pl-4 text-[16px] font-semibold text-gold hover:text-gold")}
                          >
                            {treatmentsHub.label} →
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>
          <BookButton variant="b3" className="w-full" trackLocation="mobile_menu" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
