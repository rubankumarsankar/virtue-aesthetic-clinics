import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";
import { cx } from "./ui";
import Words from "@/components/ui/Words";

const assurances = ["Individual assessment", "Options explained clearly", "No obligation to proceed"] as const;

type Props = { title: string; text: string; bookLabel: string };

/** Closing call to action: a light, centred panel so it reads apart from the dark footer below. */
export default function CategoryCta({ title, text, bookLabel }: Props) {
  return (
    <section className="pb-24 max-[960px]:pb-16">
      <div className="wrap">
        <div
          className={cx(
            "rv relative isolate flex flex-col items-center gap-[22px] overflow-hidden rounded-[40px] px-[clamp(24px,6vw,96px)] py-[clamp(64px,8vw,120px)] text-center max-[960px]:rounded-[32px]",
            "bg-[linear-gradient(180deg,#F3F7F6_0%,var(--mint)_100%)] shadow-[inset_0_0_0_1px_#E3ECEA]",
            "before:pointer-events-none before:absolute before:-top-[420px] before:left-1/2 before:-z-1 before:-ml-[380px] before:size-[760px] before:rounded-full before:content-['']",
            "before:bg-[radial-gradient(circle,rgba(217,185,138,.32),rgba(217,185,138,0)_65%)]",
          )}
        >
          <span className="kick">Next step</span>
          <h2 className="h2 max-w-[900px] text-[clamp(42px,5.4vw,76px)] leading-none tracking-[-.025em]"><Words text={title} /></h2>
          <p className="max-w-[620px] text-[clamp(17px,1.3vw,19px)] leading-[1.7] text-pretty text-muted">{text}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2 max-[640px]:w-full max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:[&_.btn]:justify-between">
            <BookButton trackLocation="hub_cta">{bookLabel}</BookButton>
            <Link
              className="btn bg-transparent px-[26px] text-ink shadow-[inset_0_0_0_1.5px_#B9CFCA] hover:bg-ink hover:text-white hover:shadow-none"
              href="/contact"
            >
              Contact the clinic
            </Link>
          </div>
          <ul className="m-0 mt-2.5 flex list-none flex-wrap justify-center gap-x-7 gap-y-2.5 p-0">
            {assurances.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 text-[14px] font-medium text-muted [&_svg]:text-teal">
                <CheckIcon size={13} /> {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
