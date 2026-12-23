import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { Tbc } from "../Tbc";
import { cx, head, section, statement, textLink } from "./ui";
import Words from "@/components/ui/Words";

/** Who leads the care: a quiet typographic statement with a link to the doctors. */
export default function CategoryLead({ title, text }: { title: string; text: string }) {
  return (
    <section className={cx(section, "pt-10 pb-[110px]")}>
      <div className="wrap">
        <div className="rv grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(40px,7vw,112px)] border-t border-line pt-14 max-[960px]:grid-cols-[minmax(0,1fr)]">
          <div className={head}>
            <span className="kick">Who leads your care</span>
            <h2 className="text-[28px] leading-[1.15] tracking-[-.015em]"><Words text={title} /></h2>
          </div>
          <div className="flex flex-col items-start gap-7">
            <p className={statement}>
              <Tbc text={text} />
            </p>
            <Link className={textLink} href="/doctors">
              Meet our doctors <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
