import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import BookButton from "@/components/booking/BookButton";
import SiteChrome from "@/components/layout/SiteChrome";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ArrowUpRight, PhoneIcon, QuestionIcon, SparkleIcon, UsersIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

type Destination = { href: string; title: string; text: string; icon: ComponentType<{ size?: number }> };

const destinations: readonly Destination[] = [
  { href: "/#treatments", title: "Treatments", text: "Skin, hair, laser & aesthetics", icon: SparkleIcon },
  { href: "/#doctors", title: "Our Doctors", text: "Meet the clinical team", icon: UsersIcon },
  { href: "/#faqs", title: "FAQs", text: "Answers before you visit", icon: QuestionIcon },
  { href: "/contact", title: "Contact", text: "Call, WhatsApp or enquire", icon: PhoneIcon },
];

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="relative overflow-hidden pt-14 pb-[120px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_15%_20%,rgba(185,211,205,.45),transparent_70%),radial-gradient(500px_380px_at_85%_70%,rgba(217,185,138,.25),transparent_70%)]"
        />
        <div className="wrap relative flex flex-col items-center gap-7 text-center">
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-[clamp(8px,2vw,24px)] font-display text-[clamp(140px,22vw,300px)] leading-[.85] font-semibold tracking-[-.06em] text-transparent select-none [-webkit-text-stroke:2px_var(--teal)] [&_.w>span]:px-[.02em]"
          >
            <span className="w">
              <span style={{ animationDelay: ".1s" }}>4</span>
            </span>
            <span className="relative h-[clamp(150px,22vw,290px)] w-[clamp(110px,16vw,210px)] flex-none animate-[fade_1s_cubic-bezier(.2,.8,.2,1)_.35s_both] overflow-hidden rounded-[999px_999px_28px_28px] shadow-[0_30px_60px_-30px_rgba(23,53,50,.55)]">
              <span className="absolute inset-0 animate-[bob_7s_ease-in-out_infinite]">
                <span className="img block h-full">
                  <Photo src="/images/home/01-hero/skin-profile.webp" alt="" sizes="210px" eager />
                </span>
              </span>
            </span>
            <span className="w">
              <span style={{ animationDelay: ".2s" }}>4</span>
            </span>
          </div>

          <span className="kick f1 [animation-delay:.3s]">Error 404 · Page not found</span>
          <h1 className="h1 f1 max-w-[760px] text-[60px] leading-none font-semibold [animation-delay:.4s]">
            This page seems to have <span className="text-teal italic">wandered off</span>
          </h1>
          <p className="f1 max-w-[560px] text-[17px] leading-[1.7] text-muted [animation-delay:.5s]">
            The link may be broken, or the page may have moved. Let&apos;s get you back to the right place — or start a conversation with
            the clinic.
          </p>
          <div className="f2 flex flex-wrap justify-center gap-3 [animation-delay:.6s]">
            <Button href="/">Back to Home</Button>
            <BookButton variant="b2" />
          </div>

          <nav
            aria-label="Popular pages"
            className="f3 mt-10 grid w-full grid-cols-4 gap-3.5 [animation-delay:.75s] max-[960px]:grid-cols-2"
          >
            {destinations.map(({ href, title, text, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col gap-[22px] rounded-3xl border border-line bg-white p-[22px] text-left text-ink no-underline transition-all duration-[450ms] ease-out-soft hover:-translate-y-1.5 hover:border-ink hover:text-ink hover:shadow-[0_24px_40px_-28px_rgba(23,53,50,.45)] max-[520px]:gap-4 max-[520px]:rounded-[20px] max-[520px]:p-4"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-[42px] place-items-center rounded-xl bg-mint transition-all duration-[350ms] group-hover:bg-ink group-hover:text-gold">
                    <Icon size={18} />
                  </span>
                  <ArrowUpRight size={18} className="transition-transform duration-[400ms] ease-out-soft group-hover:-rotate-45" />
                </span>
                <span className="flex flex-col gap-1">
                  <b className="font-display text-[19px] font-semibold tracking-[-.02em]">{title}</b>
                  <span className="text-[14px] text-[#5F7471]">{text}</span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </SiteChrome>
  );
}
