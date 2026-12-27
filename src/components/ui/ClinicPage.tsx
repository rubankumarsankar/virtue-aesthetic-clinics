import Link from "next/link";
import type { ReactNode } from "react";
import BookButton from "@/components/booking/BookButton";
import Words from "./Words";

/**
 * Building blocks for the editorial pages (About, Contact, clinician profiles).
 * Layout lives in these Tailwind class sets; headings/paragraph rhythm and the scroll motion come from
 * styles/editorial.css, which hooks onto the vc-* class names kept below.
 */

type ClassValue = string | false | null | undefined;
export const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

/** A full-width page section; pass the padding to change it (never two padding utilities on one element). */
export const vcSection = (padding = "py-[100px] max-[960px]:py-16") => cx("vc-section scroll-mt-20", padding);
/** Narrow reading column. */
export const vcProse = (width: "default" | "wide" = "default") =>
  cx("vc-prose mx-auto", width === "wide" ? "w-[min(716px,calc(100%-48px))]" : "w-[min(696px,calc(100%-48px))]");
/** A section that is itself a reading column. */
export const vcProseSection = (width: "default" | "wide" = "default") => cx(vcProse(width), vcSection("py-[110px] max-[960px]:py-16"));
export const vcMint = "vc-mint bg-mint";
/** Heading column on the left, content on the right; stacks on tablets. */
export const vcGrid = (columns = "grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]", gap = "gap-14 max-[960px]:gap-8") =>
  cx("vc-grid grid max-[960px]:grid-cols-[minmax(0,1fr)]", columns, gap);
/** A row of buttons. */
export const vcActions = (spacing = "mt-7") => cx("vc-actions flex flex-wrap items-center gap-3", spacing);
/** Intro sections on About and the profile: their buttons drop the arrow and use even padding. */
export const introButtons = "[&_.btn]:px-[26px] [&_.btn_.bi]:hidden";

type CrumbsProps = { current: string; doctor?: boolean; spacing?: "about" | "contact" | "default" };

export function Crumbs({ current, doctor = false, spacing = "default" }: CrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cx(
        "vc-crumbs flex flex-wrap gap-2 text-[13px] leading-[1.3] [&_a]:font-normal [&_a]:text-ink",
        spacing === "about" ? "mb-8" : spacing === "contact" ? "mb-[26px]" : "mb-7",
      )}
    >
      <Link href="/">Home</Link> /{" "}
      {doctor && (
        <>
          <Link href="/doctors">Our Doctors</Link> /{" "}
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function Title({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="vc-label">{label}</span>
      <h2>{typeof children === "string" ? <Words text={children} /> : children}</h2>
    </>
  );
}

export function Questions({ title, items }: { title: string; items: readonly { q: string; a: ReactNode }[] }) {
  return (
    <section className="wrap vc-section vc-questions scroll-mt-20 pt-[90px] pb-[110px] max-[960px]:py-16">
      <Title label="FAQs">{title}</Title>
      <dl className="vc-faq m-0 mt-10 border-b border-line">
        {items.map(({ q, a }) => (
          <div
            key={q}
            className="grid grid-cols-[1fr_1.2fr] gap-8 border-t border-line py-[26px] max-[960px]:grid-cols-1 max-[960px]:gap-3 max-[640px]:py-[18px]"
          >
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Closing({ title, children, doctor = false }: { title: string; children: ReactNode; doctor?: boolean }) {
  return (
    <section
      className={cx(
        "vc-close mx-4 mb-4 rounded-[48px] px-8 py-[100px] text-center text-white max-[960px]:px-6 max-[960px]:py-16 max-[640px]:mx-2.5 max-[640px]:mb-3 max-[640px]:rounded-[28px]",
        "bg-teal bg-[radial-gradient(circle,transparent_350px,#ffffff14_351px,transparent_352px_495px,#ffffff12_496px,transparent_497px)]",
      )}
    >
      <Title label="Next step">{title}</Title>
      <p>{children}</p>
      <div className={cx(vcActions(), "justify-center")}>
        <BookButton variant="b3" trackLocation={doctor ? "doctor_closing" : "about_closing"} />
        <Link href="/contact" className="btn plain border border-white text-white hover:bg-ink hover:text-white">
          {doctor ? "Contact the Clinic" : "Contact Us"}
        </Link>
      </div>
    </section>
  );
}
