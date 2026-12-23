import Link from "next/link";
import type { ReactNode } from "react";
import BookButton from "@/components/booking/BookButton";
import Words from "./Words";

export function Crumbs({ current, doctor = false }: { current: string; doctor?: boolean }) {
  return <nav aria-label="Breadcrumb" className="vc-crumbs">
    <Link href="/">Home</Link> / {doctor && <><Link href="/doctors">Our Doctors</Link> / </>}
    <span aria-current="page">{current}</span>
  </nav>;
}

export function Title({ label, children }: { label: string; children: ReactNode }) {
  return <><span className="vc-label">{label}</span><h2>{typeof children === "string" ? <Words text={children} /> : children}</h2></>;
}

export function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return <section className="wrap vc-section vc-questions">
    <Title label="FAQs">{title}</Title>
    <dl className="vc-faq">
      {items.map(({ q, a }) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
    </dl>
  </section>;
}

export function Closing({ title, children, doctor = false }: { title: string; children: ReactNode; doctor?: boolean }) {
  return <section className="vc-close">
    <Title label="Next step">{title}</Title>
    <p>{children}</p>
    <div className="vc-actions">
      <BookButton variant="b3" trackLocation={doctor ? "doctor_closing" : "about_closing"} />
      <Link href="/contact" className="btn plain">{doctor ? "Contact the Clinic" : "Contact Us"}</Link>
    </div>
  </section>;
}
