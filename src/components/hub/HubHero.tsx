import Link from "next/link";
import type { ReactNode } from "react";
import BookButton from "@/components/booking/BookButton";
import RotatingBadge from "@/components/booking/RotatingBadge";
import Photo from "@/components/ui/Photo";
import { ArrowDown, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import type { HeroVariant, Img } from "@/data/hubs/types";
import { Tbc } from "./Tbc";

export type HubHeroProps = {
  crumbs: { label: string; href?: string }[];
  kicker: string;
  words: [string, boolean?][];
  size: number;
  lead: string;
  bookLabel: string;
  /** Second button; `whatsapp` shows the chat icon instead of the down arrow. */
  secondary: { label: string; href: string; whatsapp?: boolean };
  revline?: string;
  image?: Img;
  imagePosition?: string;
  imageAlt: string;
  tint: string;
  chipKicker: string;
  chipTitle: string;
  badge: string;
  /** Layout; "center" (treatments hub) centres the text and shows `below` underneath. */
  variant?: HeroVariant | "center";
  glass?: { kicker: string; text: string }[];
  specs?: { label: string; value: string }[];
  mosaic?: Img[];
  orbit?: string[];
  /** "mosaic" variant: service count tile + marquee of group names. */
  stats?: { count: number; groups: string[] };
  /** Extra content under the actions (e.g. quick links). */
  children?: ReactNode;
  /** "center" variant: content under the centred text block. */
  below?: ReactNode;
};

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function Crumbs({ crumbs }: { crumbs: HubHeroProps["crumbs"] }) {
  return (
    <nav aria-label="Breadcrumb" className="hb-crumbs f1" style={{ animationDelay: "0s" }}>
      {crumbs.map((c, i) => (
        <span key={c.label} style={{ display: "inline-flex", gap: 6 }}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

function Headline({ words, size, onDark }: { words: HubHeroProps["words"]; size: string | number; onDark?: boolean }) {
  return (
    <h1 className="h1" style={{ fontSize: size, lineHeight: 0.96 }}>
      {words.map(([word, accent], i) => (
        <span key={`${word}-${i}`}>
          {i > 0 && " "}
          <span className="w">
            <span style={{ animationDelay: `${0.12 + i * 0.07}s`, ...(accent && { color: onDark ? "#D9B98A" : "#316863", fontStyle: "italic" }) }}>{word}</span>
          </span>
        </span>
      ))}
    </h1>
  );
}

function Actions({ p, onDark }: { p: HubHeroProps; onDark?: boolean }) {
  return (
    <div className="f2" style={{ display: "flex", flexWrap: "wrap", gap: 12, ...(p.variant === "center" && { justifyContent: "center" }) }}>
      <BookButton variant={onDark ? "b3" : "b1"} trackLocation="hub_hero">
        {p.bookLabel}
      </BookButton>
      <a className={`btn ${onDark ? "hx-bw" : "b2"}`} href={p.secondary.href}>
        {p.secondary.label}{" "}
        <span className="bi">{p.secondary.whatsapp ? <WhatsAppIcon size={16} /> : <ArrowDown />}</span>
      </a>
    </div>
  );
}

function Revline({ text, onDark }: { text?: string; onDark?: boolean }) {
  if (!text) return null;
  return (
    <p className={`hb-revline f2${onDark ? " light" : ""}`}>
      <span className="hb-rvdot" aria-hidden="true" />
      <Tbc text={text} />
    </p>
  );
}

function Media({ image, alt, tint, className, sizes, eager, objectPosition }: { image?: Img; alt: string; tint: string; className: string; sizes: string; eager?: boolean; objectPosition?: string }) {
  return (
    <div className={`img ${className}`} style={{ background: tint }} role={image ? undefined : "img"} aria-label={image ? undefined : alt}>
      {image && <Photo src={image.src} alt={image.alt} sizes={sizes} eager={eager} objectPosition={objectPosition ?? "center 35%"} />}
    </div>
  );
}

/** Full-bleed photo with a dark shade; headline bottom-left, frosted cards on the right. */
function FullHero(p: HubHeroProps) {
  return (
    <div style={{ position: "relative" }}>
      <div className="hx-full f1" style={{ animationDelay: "0s" }}>
        <Media image={p.image} alt={p.imageAlt} tint={p.tint} className="hx-full-bg" sizes="(max-width: 960px) 100vw, 1216px" eager objectPosition={p.imagePosition} />
        <div className="hx-shade" aria-hidden="true" />
        <div className="cv-glow" aria-hidden="true" style={{ width: 700, height: 700, left: -200, bottom: -360, opacity: 0.35, zIndex: -1 }} />
        <div className="hx-full-inner cv-dark">
          <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: "1 1 560px", minWidth: 0 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              {p.kicker}
            </span>
            <Headline words={p.words} size="clamp(52px, 6.4vw, 96px)" onDark />
            <p style={{ fontSize: 19, lineHeight: 1.6, color: "#E6EFED", maxWidth: 560 }}>{p.lead}</p>
            <Actions p={p} onDark />
            <Revline text={p.revline} onDark />
            {p.children}
          </div>
          {p.glass && p.glass.length > 0 && (
            <div className="f2" style={{ display: "flex", flexDirection: "column", gap: 12, flex: "0 1 320px" }}>
              {p.glass.map((g) => (
                <div key={g.kicker} className="hx-glass">
                  <small>{g.kicker}</small>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <RotatingBadge id="ring-hub" light trackLocation="hub_badge" style={{ right: 48, top: -56 }} />
    </div>
  );
}

/** Dark panel on a faint grid: headline left; scanning photo + spec chips right. */
function DarkHero(p: HubHeroProps) {
  return (
    <div className="hx-dk f1" style={{ animationDelay: "0s" }}>
      <div className="hx-grid" aria-hidden="true" />
      <div className="cv-glow" aria-hidden="true" style={{ width: 760, height: 760, right: -240, top: -280, opacity: 0.4, zIndex: -1 }} />
      <div className="hx-split hx-dk-inner cv-dark">
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="kick" style={{ color: "#D9B98A" }}>
            {p.kicker}
          </span>
          <Headline words={p.words} size="clamp(50px, 5.8vw, 86px)" onDark />
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "#C9DBD7", maxWidth: 540 }}>{p.lead}</p>
          <Actions p={p} onDark />
          <Revline text={p.revline} onDark />
          {p.children}
        </div>
        <div className="f2" style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
          <div className="hx-scanp">
            <Media image={p.image} alt={p.imageAlt} tint={p.tint} className="hx-fill" sizes="(max-width: 960px) 100vw, 560px" eager objectPosition={p.imagePosition} />
            <div className="hx-scan" aria-hidden="true" />
          </div>
          {p.specs && p.specs.length > 0 && (
            <div className="hx-specs">
              {p.specs.map((s) => (
                <div key={s.label} className="hx-spec">
                  <span>{s.label}</span>
                  <b>{s.value}</b>
                </div>
              ))}
            </div>
          )}
          <RotatingBadge id="ring-hub" light trackLocation="hub_badge" style={{ right: 18, top: 18 }} />
        </div>
      </div>
    </div>
  );
}

/** Headline left; arch + two photos + count tile on the right; group-name marquee underneath. */
function MosaicHero(p: HubHeroProps) {
  const [second, third] = p.mosaic ?? [];
  const groups = p.stats?.groups ?? [];
  return (
    <>
      <div className="hx-split" style={{ gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, .85fr)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span className="kick f1" style={{ animationDelay: ".05s" }}>
            {p.kicker}
          </span>
          <Headline words={p.words} size="clamp(50px, 6vw, 92px)" />
          <p className="f1" style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C", maxWidth: 560 }}>
            {p.lead}
          </p>
          <Actions p={p} />
          <Revline text={p.revline} />
          {p.children}
        </div>
        <div className="hx-mosaic f2">
          <Media image={p.image} alt={p.imageAlt} tint={p.tint} className="hx-m hx-m1" sizes="(max-width: 960px) 50vw, 280px" eager objectPosition={p.imagePosition} />
          <Media image={second} alt={p.imageAlt} tint="linear-gradient(160deg,#F1E4D4,#D2A98F)" className="hx-m" sizes="(max-width: 960px) 50vw, 280px" />
          <Media image={third} alt={p.imageAlt} tint="linear-gradient(160deg,#DCE9E6,#8DB8B0)" className="hx-m" sizes="(max-width: 960px) 50vw, 280px" />
          {p.stats && (
            <div className="hx-m hx-count">
              <b>{p.stats.count}</b>
              <span>services across {numberWords[groups.length] ?? groups.length} groups</span>
            </div>
          )}
          <RotatingBadge id="ring-hub" trackLocation="hub_badge" style={{ left: -64, top: 150 }} />
        </div>
      </div>
      {groups.length > 0 && (
        <div className="hx-marq" aria-hidden="true">
          <div className="hx-trk">
            {[...groups, ...groups, ...groups, ...groups].map((g, i) => (
              <span key={`${g}-${i}`}>{g}</span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/** Headline left; arch photo inside a slowly turning ring of concern labels, service count and badge on the right. */
function OrbitHero(p: HubHeroProps) {
  const labels = p.orbit ?? [];
  return (
    <div className="hx-split">
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <span className="kick f1" style={{ animationDelay: ".05s" }}>
          {p.kicker}
        </span>
        <Headline words={p.words} size="clamp(52px, 7vw, 108px)" />
        <p className="f1" style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C", maxWidth: 520 }}>
          {p.lead}
        </p>
        <Actions p={p} />
        <Revline text={p.revline} />
        {p.children}
      </div>
      <div className="hx-orbitw f2">
        {labels.length > 0 && (
          <div className="hx-orbit" aria-hidden="true">
            {labels.map((l, i) => {
              const a = (i / labels.length) * 2 * Math.PI;
              const left = (50 + 50 * Math.sin(a)).toFixed(1);
              const top = (50 - 50 * Math.cos(a)).toFixed(1);
              return (
                <span key={l} className="hx-oc" style={{ left: `calc(${left}% - 60px)`, top: `calc(${top}% - 18px)` }}>
                  {l}
                </span>
              );
            })}
          </div>
        )}
        <Media image={p.image} alt={p.imageAlt} tint={p.tint} className="hx-orbit-photo" sizes="(max-width: 960px) 100vw, 480px" eager objectPosition={p.imagePosition} />
        {p.stats && (
          <div className="hx-ocount">
            <b>{p.stats.count}</b>
            <span>services</span>
          </div>
        )}
        <RotatingBadge id="ring-hub" trackLocation="hub_badge" style={{ right: 10, top: 20 }} />
      </div>
    </div>
  );
}

/** Centred headline and actions, with `below` (e.g. a bento of categories) underneath. */
function CenterHero(p: HubHeroProps) {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24, maxWidth: 1080, margin: "0 auto" }}>
        <span className="kick f1" style={{ animationDelay: ".05s" }}>
          {p.kicker}
        </span>
        <Headline words={p.words} size="clamp(52px, 7vw, 108px)" />
        <p className="f1" style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C", maxWidth: 640 }}>
          {p.lead}
        </p>
        <Actions p={p} />
        {p.children && (
          <div className="f2" style={{ display: "flex", justifyContent: "center" }}>
            {p.children}
          </div>
        )}
      </div>
      {p.below && <div className="f3">{p.below}</div>}
    </>
  );
}

/** Default: headline beside the lead + actions, wide photo with two floating cards. */
function SplitHero(p: HubHeroProps) {
  return (
    <>
      <div className="hb-hero">
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="kick f1" style={{ animationDelay: ".05s" }}>
            {p.kicker}
          </span>
          <Headline words={p.words} size={p.size} />
        </div>
        <div className="f2" style={{ display: "flex", flexDirection: "column", gap: 22, paddingBottom: 8 }}>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "#173532", fontWeight: 500 }}>{p.lead}</p>
          <Actions p={p} />
          <Revline text={p.revline} />
          {p.children}
        </div>
      </div>

      <div className="hb-visual f2">
        <Media image={p.image} alt={p.imageAlt} tint={p.tint} className="hb-visual-media" sizes="(max-width: 960px) 100vw, 1216px" eager objectPosition={p.imagePosition} />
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
    </>
  );
}

const layouts = { split: SplitHero, full: FullHero, dark: DarkHero, mosaic: MosaicHero, orbit: OrbitHero, center: CenterHero };

/** Hub / service hero: breadcrumb, word-reveal headline, lead + actions and a variant-specific visual. */
export default function HubHero(p: HubHeroProps) {
  const variant = p.variant ?? "split";
  const Layout = layouts[variant];
  const compact = variant === "full" || variant === "dark" || variant === "orbit";
  return (
    <section
      id="top"
      className="sec"
      style={{ paddingBlock: compact ? "32px clamp(72px, 8vw, 110px)" : "40px 90px", overflow: "clip", position: "relative", isolation: "isolate" }}
    >
      <div
        className="cv-glow"
        aria-hidden="true"
        style={
          variant === "center"
            ? { width: 980, height: 980, left: "50%", top: -520, marginLeft: -490, zIndex: -1, opacity: 0.42 }
            : { width: 860, height: 860, right: -300, top: -320, zIndex: -1 }
        }
      />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: compact ? 28 : variant === "center" ? 40 : 36 }}>
        <Crumbs crumbs={p.crumbs} />
        <Layout {...p} />
      </div>
    </section>
  );
}
