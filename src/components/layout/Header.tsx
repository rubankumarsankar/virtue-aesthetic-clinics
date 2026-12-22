"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import BookButton from "@/components/booking/BookButton";
import { ArrowRight, ChevronDown, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { bodyContouringGroup, mainNav, megaCategories, treatmentsHub } from "@/data/navigation";
import { track } from "@/lib/track";

/** Real routes get the "current page" pill; home-page anchors ("/#about") never do. */
const isCurrent = (href: string, pathname: string) => {
  if (href.includes("#")) return false;
  const h = href.replace(/\/+$/, "") || "/";
  if (h === "/") return pathname === "/";
  return pathname === h || pathname.startsWith(`${h}/`);
};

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

  return (
    <header className="hdr">
      <div className="wrap hdr-row">
        <Link href="/" aria-label="Virtue Aesthetic Clinic home" className="hdr-logo">
          <Image src="/images/brand/logo.png" alt="Virtue Aesthetic Clinic" width={180} height={104} loading="eager" />
        </Link>

        <nav className="navpill" aria-label="Main">
          {mainNav.map((item) => {
            const current = isCurrent(item.href, pathname);
            if (item.label !== "Treatments") {
              return (
                <Link key={item.label} href={item.href} className={`nl${current ? " on" : ""}`} aria-current={current ? "page" : undefined}>
                  {item.label}
                </Link>
              );
            }
            return (
              <div
                key={item.label}
                className={`mm-wrap${megaSuppressed ? " mm-off" : ""}`}
                onMouseEnter={() => setMegaHover(true)}
                onMouseLeave={() => { setMegaHover(false); setMegaSuppressed(false); }}
                onFocus={() => setMegaFocus(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setMegaFocus(false);
                }}
                onKeyDown={onMegaKeyDown}
              >
                <Link
                  href={item.href}
                  className={`nl mm-trigger${current ? " on" : ""}`}
                  aria-expanded={!megaSuppressed && (megaHover || megaFocus)}
                  aria-controls="treatment-categories"
                  aria-current={current ? "page" : undefined}
                  onFocus={() => setMegaSuppressed(false)}
                >
                  Treatments <ChevronDown />
                </Link>

                <div id="treatment-categories" className="mm" role="region" aria-label="Treatment categories">
                  <div className="mm-inner">
                    <div className="mm-intro">
                      <p className="mm-title">Explore Treatments</p>
                      <p className="mm-sub">Select a category to explore its services.</p>
                    </div>
                    <ul className="mm-grid">
                      {megaCategories.map((c) => (
                        <li key={c.title}>
                          <Link
                            href={c.href}
                            className={`mm-cat${isCurrent(c.href, pathname) ? " on" : ""}`}
                            aria-current={isCurrent(c.href, pathname) ? "page" : undefined}
                            onClick={() => {
                              track("mega_menu_category_click", { category: c.title });
                              closeMega();
                            }}
                          >
                            <span className="mm-cat-title">
                              {c.title}
                              {isCurrent(c.href, pathname) && <span className="mm-here">You are here</span>}
                            </span>
                            <span className="mm-cat-desc">{c.description}</span>
                            <span className="mm-cat-count">
                              View services <span aria-hidden="true">→</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mm-bar">
                    <div className="mm-also" role="group" aria-labelledby="mm-bfc-label">
                      <span id="mm-bfc-label" className="mm-also-label">
                        {bodyContouringGroup.label}
                      </span>
                      <ul className="mm-also-links">
                        {bodyContouringGroup.links.map((l) => (
                          <li key={l.label}>
                            <Link
                              href={l.href}
                              className={isCurrent(l.href, pathname) ? "on" : undefined}
                              aria-current={isCurrent(l.href, pathname) ? "page" : undefined}
                              onClick={() => {
                                track("mega_menu_category_click", { category: l.label });
                                closeMega();
                              }}
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={treatmentsHub.href}
                      className="mm-all"
                      onClick={() => {
                        track("view_all_treatments_click", { location: "mega_menu" });
                        closeMega();
                      }}
                    >
                      {treatmentsHub.label} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hdr-actions">
          <BookButton className="hcta" trackLocation="header" />
          <button
            type="button"
            className="burger"
            ref={toggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="mnav">
          <nav aria-label="Mobile">
            <ul className="mnav-list">
              {mainNav.map((item) => {
                const current = isCurrent(item.href, pathname);
                if (item.label !== "Treatments") {
                  return (
                    <li key={item.label}>
                      <Link href={item.href} className="ml" aria-current={current ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={item.label}>
                    <div className="mnav-row">
                      <Link href={item.href} className="ml" aria-current={current ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                        Treatments
                      </Link>
                      <button
                        type="button"
                        className={`mnav-toggle${treatmentsOpen ? " open" : ""}`}
                        aria-expanded={treatmentsOpen}
                        aria-controls="mobile-treatments"
                        aria-label={treatmentsOpen ? "Hide treatment categories" : "Show treatment categories"}
                        onClick={() => setTreatmentsOpen((o) => !o)}
                      >
                        <ChevronDown size={18} />
                      </button>
                    </div>
                    <div id="mobile-treatments" className={`mnav-acc${treatmentsOpen ? " open" : ""}`}>
                      <ul>
                        {megaCategories.map((c) => (
                          <li key={c.title}>
                            <Link
                              href={c.href}
                              aria-current={isCurrent(c.href, pathname) ? "page" : undefined}
                              onClick={() => {
                                track("mega_menu_category_click", { category: c.title, location: "mobile_menu" });
                                setMenuOpen(false);
                              }}
                            >
                              {c.title}
                            </Link>
                          </li>
                        ))}
                        <li className="mnav-group">
                          <span className="mnav-group-label" id="mnav-bfc-label">
                            {bodyContouringGroup.label}
                          </span>
                          <ul aria-labelledby="mnav-bfc-label">
                            {bodyContouringGroup.links.map((l) => (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  aria-current={isCurrent(l.href, pathname) ? "page" : undefined}
                                  onClick={() => {
                                    track("mega_menu_category_click", { category: l.label, location: "mobile_menu" });
                                    setMenuOpen(false);
                                  }}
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
                            className="mnav-all"
                            onClick={() => {
                              track("view_all_treatments_click", { location: "mobile_menu" });
                              setMenuOpen(false);
                            }}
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
          <BookButton variant="b3" className="mnav-cta" trackLocation="mobile_menu" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
