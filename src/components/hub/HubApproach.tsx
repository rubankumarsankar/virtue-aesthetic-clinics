import Link from "next/link";
import { ArrowRight, UserIcon } from "@/components/ui/Icons";
import { Tbc } from "./Tbc";

/** Dark banner naming who leads the care, linking to the doctor profile. */
export default function HubApproach({ title, text }: { title: string; text: string }) {
  return (
    <section className="sec" style={{ paddingBlock: "90px 40px" }}>
      <div className="wrap">
        <div className="hb-appr rv">
          <div className="hb-apic" aria-hidden="true">
            <UserIcon size={30} strokeWidth={1.8} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: "1 1 420px", minWidth: 0 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              The clinic&apos;s approach
            </span>
            <h2 className="h2" style={{ fontSize: 40, lineHeight: 1.05, fontWeight: 600, color: "#fff" }}>
              {title}
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#C9DBD7" }}>
              <Tbc text={text} />
            </p>
          </div>
          <Link className="hb-aplink" href="/#doctors">
            View Dr. Deepak Raj&apos;s profile <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
