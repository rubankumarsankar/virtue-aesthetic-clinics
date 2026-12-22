import { ArrowDown } from "@/components/ui/Icons";
import { Tbc } from "../Tbc";

type Props = {
  kicker: string;
  title: string;
  paragraphs: string[];
  servicesAnchor: string;
};

/** Overview: large editorial title, the first paragraph set as a display statement, the rest beside it. */
export default function CategoryIntro({ kicker, title, paragraphs, servicesAnchor }: Props) {
  const [lead, ...rest] = paragraphs;
  return (
    <section id="overview" className="ct-sec ct-intro">
      <div className="wrap">
        <div className="ct-head rv">
          <span className="kick">{kicker}</span>
          <h2 className="h2 ct-h2 ct-intro-title">{title}</h2>
        </div>
        <div className="ct-intro-grid rv">
          {lead && (
            <p className="ct-statement">
              <Tbc text={lead} />
            </p>
          )}
          <div className="ct-intro-side">
            {rest.map((t) => (
              <p key={t}>
                <Tbc text={t} />
              </p>
            ))}
            <a className="ct-textlink" href={`#${servicesAnchor}`}>
              See the services <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
