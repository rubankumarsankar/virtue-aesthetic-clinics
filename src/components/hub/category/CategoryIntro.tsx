import { ArrowDown } from "@/components/ui/Icons";
import { Tbc } from "../Tbc";
import { cx, h2, head, section, statement, textLink } from "./ui";
import Words from "@/components/ui/Words";

type Props = {
  kicker: string;
  title: string;
  paragraphs: readonly string[];
  servicesAnchor: string;
};

/** Overview: large editorial title, the first paragraph set as a display statement, the rest beside it. */
export default function CategoryIntro({ kicker, title, paragraphs, servicesAnchor }: Props) {
  const [lead, ...rest] = paragraphs;
  return (
    <section id="overview" className={cx(section, "pt-[120px] pb-[110px]")}>
      <div className="wrap">
        <div className={cx(head, "rv")}>
          <span className="kick">{kicker}</span>
          <h2 className={cx(h2, "max-w-[900px]")}><Words text={title} /></h2>
        </div>
        <div className="rv mt-14 grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-[clamp(40px,7vw,112px)] border-t border-line pt-11 max-[960px]:mt-10 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:pt-8">
          {lead && (
            <p className={statement}>
              <Tbc text={lead} />
            </p>
          )}
          <div className="flex flex-col items-start gap-[18px] pt-1.5 [&_p]:text-[17px] [&_p]:leading-[1.75] [&_p]:text-muted">
            {rest.map((t) => (
              <p key={t}>
                <Tbc text={t} />
              </p>
            ))}
            <a className={textLink} href={`#${servicesAnchor}`}>
              See the services <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
