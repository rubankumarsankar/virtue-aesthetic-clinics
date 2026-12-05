import Link from "next/link";
import type { ReactNode } from "react";
import BookButton from "@/components/booking/BookButton";
import RotatingBadge from "@/components/booking/RotatingBadge";
import Photo from "@/components/ui/Photo";
import { ArrowDown, CheckIcon } from "@/components/ui/Icons";
import type { Img } from "@/data/hubs/types";
import { Tbc } from "./Tbc";

export type HubHeroProps = {
  crumbs: { label: string; href?: string }[];
  kicker: string;
  words: [string, boolean?][];
  size: number;
  lead: string;
  bookLabel: string;
  secondary: { label: string; href: string };
  revline?: string;
  image?: Img;
  imageAlt: string;
  tint: string;
  chipKicker: string;
  chipTitle: string;
  badge: string;
  children?: ReactNode;
};

/** Hub hero: breadcrumb, word-reveal headline, lead + actions, wide photo with two floating cards. */
export default function HubHero(p: HubHeroProps) {
  return (
    <section id="top" className="sec" style={{ paddingBlock: "40px 90px", overflow: "hidden", position: "relative", isolation: "isolate" }}>
      <div className="cv-glow" aria-hidden="true" style={{ width: 860, height: 860, right: -300, top: -320, zIndex: -1 }} />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <nav aria-label="Breadcrumb" className="hb-crumbs f1" style={{ animationDelay: "0s" }}>
          {p.crumbs.map((c, i) => (
            <span key={c.label} style={{ display: "inline-flex", gap: 6 }}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>

        <div className="hb-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <span className="kick f1" style={{ animationDelay: ".05s" }}>
              {p.kicker}
            </span>
            <h1 className="h1" style={{ fontSize: p.size, lineHeight: 0.96, fontWeight: 600 }}>
              {p.words.map(([word, accent], i) => (
                <span key={`${word}-${i}`}>
                  {i > 0 && " "}
                  <span className="w">
                    <span style={{ animationDelay: `${0.1 + i * 0.08}s`, ...(accent && { color: "#316863", fontStyle: "italic" }) }}>{word}</span>
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <div className="f2" style={{ display: "flex", flexDirection: "column", gap: 22, paddingBottom: 8 }}>
            <p style={{ fontSize: 19, lineHeight: 1.6, color: "#173532", fontWeight: 500 }}>{p.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <BookButton trackLocation="hub_hero">{p.bookLabel}</BookButton>
              <a className="btn b2" href={p.secondary.href}>
                {p.secondary.label}{" "}
                <span className="bi">
                  <ArrowDown />
                </span>
              </a>
            </div>
            {p.revline && (
              <p className="hb-revline">
                <span className="hb-rvdot" aria-hidden="true" />
                <Tbc text={p.revline} />
              </p>
            )}
            {p.children}
          </div>
        </div>

        <div className="hb-visual f2">
          <div className="hb-visual-media img" style={{ background: p.tint }} role={p.image ? undefined : "img"} aria-label={p.image ? undefined : p.imageAlt}>
            {p.image && <Photo src={p.image.src} alt={p.image.alt} sizes="(max-width: 960px) 100vw, 1216px" eager objectPosition="center 35%" />}
          </div>
          <div className="hb-float hb-float-top">
            <span className="hb-float-k">{p.chipKicker}</span>
            <span className="hb-float-t">{p.chipTitle}</span>
          </div>
          <div className="hb-float hb-float-bottom">
            <span className="hb-float-dot">
              <CheckIcon size={16} />
            </span>
            <span className="hb-float-t" style={{ fontSize: 16 }}>
              {p.badge}
            </span>
          </div>
          <RotatingBadge id="ring-hub" trackLocation="hub_badge" style={{ right: 48, bottom: -52 }} />
        </div>
      </div>
    </section>
  );
}
