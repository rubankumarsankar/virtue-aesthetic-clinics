"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicService } from "@/lib/services";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionIntro from "@/components/ui/SectionIntro";
import { ArrowRight } from "@/components/ui/Icons";
import type { ImageRef } from "@/data/home";

type Option = { title: string; label: string; href: string; image: ImageRef };

/** Brand gradients cycled behind thumbnails while images load (or when a service has no image). */
const tints = [
  "linear-gradient(160deg,#DCE9E6,#B9D3CD)",
  "linear-gradient(160deg,#F1E4D4,#E2C3A3)",
  "linear-gradient(160deg,#B9D3CD,#5A8F87)",
  "linear-gradient(160deg,#D5E6E2,#8DB8B0)",
  "linear-gradient(160deg,#EEF4F2,#D9B98A)",
  "linear-gradient(160deg,#F1E4D4,#D2A98F)",
];

export default function FeaturedTreatmentsList({ services, options }: { services: PublicService[]; options: Option[] }) {
  const filters = ["All", ...new Set(services.map((s) => s.category))];
  const [filter, setFilter] = useState("All");
  const shown = services.filter((s) => filter === "All" || s.category === filter);

  return (
    <section className="sec cv-mist" style={{ paddingBlock: 120, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 32 }}>
          <SectionIntro
            className=""
            maxWidth={700}
            kicker="Featured treatments"
            title="Explore Some of Our Treatment Options"
            text="Looking for information about a particular skin, hair or aesthetic concern? Explore some of the treatment services available at Virtue Aesthetic Clinic."
          />
          <div role="group" aria-label="Filter treatments" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {filters.map((label) => (
              <button
                key={label}
                type="button"
                className={`pill ${label === filter ? "on" : ""}`}
                aria-pressed={label === filter}
                onClick={() => setFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="cv-fgrid">
          {shown.map((t, i) => (
            // filter in the key remounts cards so the staggered pop-in replays on every filter change
            <Link key={`${filter}-${t.slug}`} className="cv-fcard cv-pop" href={t.link || "/contact"} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="fi img" style={{ background: tints[i % tints.length] }}>
                {t.imageUrl && <Photo src={t.imageUrl} alt={t.imageAlt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />}
              </div>
              <div className="fb">
                <span className="fk">{t.category}</span>
                <h3>{t.title}</h3>
                <p>{t.summary}</p>
                <span className="fa">
                  Learn more{" "}
                  <span aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <nav className="opt-strip rv" aria-label="More treatment options">
          <span className="kick">More options</span>
          {options.map((o) => (
              <Link key={o.title} href={o.href} className="opt-card">
                <span className="img still opt-pic">
                  <Photo src={o.image.src} alt={o.image.alt} sizes="120px" />
                </span>
                {o.label}
              </Link>
          ))}
        </nav>

        <div className="rv">
          <Button href="/treatments">View All Treatments</Button>
        </div>
      </div>
    </section>
  );
}
