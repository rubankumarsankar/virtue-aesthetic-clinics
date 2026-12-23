import BookButton from "@/components/booking/BookButton";
import Words from "@/components/ui/Words";
import { cx, h2, head, section, splitHead, sub } from "./ui";

type Props = {
  steps: readonly { title: string; text: string }[];
  bookLabel: string;
};

/** Gold rule that draws in as the step scrolls into view (browsers with scroll-driven animations). */
const stepRule = cx(
  "mb-3 block h-0.5 w-12 origin-left bg-gold",
  "supports-[animation-timeline:view()]:[animation-name:ct-rule] supports-[animation-timeline:view()]:[animation-fill-mode:both] supports-[animation-timeline:view()]:[animation-timing-function:linear]",
  "supports-[animation-timeline:view()]:[animation-timeline:view()] supports-[animation-timeline:view()]:[animation-range:entry_20%_cover_40%]",
);

/** "Your visit": the one dark band on the page; steps sit in columns divided by hairlines. */
export default function CategoryConsult({ steps, bookLabel }: Props) {
  return (
    <section id="consultation" className={cx(section, "bg-ink py-[120px] text-white")}>
      <div className="wrap">
        <div className={cx(splitHead, "rv")}>
          <div className={head}>
            <span className="kick text-gold">Your first visit</span>
            <h2 className={h2}>
              <Words text="How a consultation" /> <em>
                <Words text="works" start={3} />
              </em>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-6">
            <p className={cx(sub, "text-mist")}>Nothing is decided until you have understood your options.</p>
            <BookButton variant="b3" trackLocation="hub_consult">
              {bookLabel}
            </BookButton>
          </div>
        </div>
        <ol className="m-0 mt-[72px] grid list-none grid-cols-3 p-0 max-[960px]:mt-12 max-[960px]:grid-cols-1 max-[960px]:gap-9">
          {steps.map((s) => (
            <li
              key={s.title}
              className={cx(
                "rv flex flex-col gap-4 pr-10",
                "[&+&]:border-l [&+&]:border-white/14 [&+&]:pl-10",
                "max-[960px]:pr-0 max-[960px]:[&+&]:border-l-0 max-[960px]:[&+&]:pl-0",
              )}
            >
              <span className={stepRule} aria-hidden="true" />
              <h3 className="text-[28px] leading-[1.15] tracking-[-.015em]">{s.title}</h3>
              <p className="text-[16px] leading-[1.7] text-mist">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
