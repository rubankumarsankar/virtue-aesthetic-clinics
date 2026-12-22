import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { Tbc } from "../Tbc";

/** Who leads the care: a quiet typographic statement with a link to the doctors. */
export default function CategoryLead({ title, text }: { title: string; text: string }) {
  return (
    <section className="ct-sec ct-lead">
      <div className="wrap">
        <div className="ct-lead-grid rv">
          <div className="ct-head">
            <span className="kick">Who leads your care</span>
            <h2 className="ct-lead-title">{title}</h2>
          </div>
          <div className="ct-lead-body">
            <p className="ct-statement">
              <Tbc text={text} />
            </p>
            <Link className="ct-textlink" href="/doctors">
              Meet our doctors <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
