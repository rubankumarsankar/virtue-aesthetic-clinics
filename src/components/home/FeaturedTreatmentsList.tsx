"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicService } from "@/lib/services";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionIntro from "@/components/ui/SectionIntro";
import { ArrowRight } from "@/components/ui/Icons";
import type { ImageRef } from "@/data/home";
import { cx, featured } from "@/components/ui/canvas";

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
                className={cx("pill", label === filter && "on", featured.pill)}
                aria-pressed={label === filter}
                onClick={() => setFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={featured.grid}>
          {shown.map((t, i) => (
            // filter in the key remounts cards so the staggered pop-in replays on every filter change
            <Link key={`${filter}-${t.slug}`} className={featured.card} href={t.link || "/contact"} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={featured.media} style={{ background: tints[i % tints.length] }}>
                {t.imageUrl && <Photo src={t.imageUrl} alt={t.imageAlt} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />}
              </div>
              <div className={featured.body}>
                <span className={featured.kicker}>{t.category}</span>
                <h3 className={featured.title}>{t.title}</h3>
                <p className={featured.text}>{t.summary}</p>
                <span className={featured.more}>
                  Learn more{" "}
                  <span aria-hidden="true" className={featured.arrow}>
                    <ArrowRight size={16} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <nav className="rv flex flex-wrap items-center gap-3 [&>.kick]:mr-1.5" aria-label="More treatment options">
          <span className="kick">More options</span>
          {options.map((o) => (
              <Link key={o.title} href={o.href} className="opt-card inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-[18px] pl-1.5 text-[14.5px] font-semibold text-ink no-underline hover:bg-ink hover:text-white">
                <span className="img still opt-pic relative h-[42px] w-[58px] flex-none overflow-hidden rounded-full">
                  <Photo src={o.image.src} alt={o.image.alt} sizes="58px" />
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
