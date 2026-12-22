"use client";

import { useEffect, useRef, useState } from "react";
import BookButton from "@/components/booking/BookButton";

type Props = {
  name: string;
  links: { id: string; label: string }[];
  bookLabel: string;
};

/** Sticky in-page navigation for a category hub; highlights the section currently in view. */
export default function CategoryNav({ name, links, bookLabel }: Props) {
  const [active, setActive] = useState(links[0]?.id ?? "");
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  // Keep the active link visible when the row scrolls sideways on small screens.
  useEffect(() => {
    const row = rowRef.current;
    const link = row?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    if (!row || !link) return;
    const left = link.offsetLeft - row.clientWidth / 2 + link.clientWidth / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="ct-nav" aria-label={`${name} sections`}>
      <div className="wrap ct-nav-in">
        <span className="ct-nav-name">{name}</span>
        <div className="ct-nav-row" ref={rowRef}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "on" : undefined} aria-current={active === l.id ? "location" : undefined}>
              {l.label}
            </a>
          ))}
        </div>
        <BookButton className="ct-nav-book" trackLocation="hub_local_nav" iconSize={14}>
          {bookLabel}
        </BookButton>
      </div>
    </nav>
  );
}
