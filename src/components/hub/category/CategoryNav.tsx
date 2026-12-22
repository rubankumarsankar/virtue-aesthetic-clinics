"use client";

import { useEffect, useRef, useState } from "react";
import BookButton from "@/components/booking/BookButton";
import { cx } from "./ui";

type Props = {
  name: string;
  links: readonly { id: string; label: string }[];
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
    row.scrollTo({ left: link.offsetLeft - row.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={`${name} sections`}
      className="sticky top-[84px] z-40 mt-14 border-b border-[#E3ECEA] bg-white/90 backdrop-blur-[16px] backdrop-saturate-[1.4] max-[960px]:mt-10"
    >
      <div className="wrap flex min-h-16 items-center gap-7">
        <span className="font-display text-[20px] font-normal tracking-[-.01em] whitespace-nowrap max-[1100px]:hidden">{name}</span>
        <div ref={rowRef} className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={on ? "location" : undefined}
                className={cx(
                  "relative flex-none px-3 py-[21px] text-[14px] font-medium no-underline transition-colors duration-300 hover:text-ink max-[640px]:px-2.5",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:bg-ink after:transition-transform after:duration-[450ms] after:ease-out-soft after:content-['']",
                  on ? "text-ink after:scale-x-100" : "text-[#5F7471] after:scale-x-0",
                )}
              >
                {l.label}
              </a>
            );
          })}
        </div>
        <BookButton className="min-h-[42px] flex-none pl-5 text-[14px] max-[960px]:hidden [&_.bi]:size-[30px]" trackLocation="hub_local_nav" iconSize={14}>
          {bookLabel}
        </BookButton>
      </div>
    </nav>
  );
}
