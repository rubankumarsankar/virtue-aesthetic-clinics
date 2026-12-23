import Link from "next/link";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { ArrowDown, ArrowRight } from "@/components/ui/Icons";
import { bodyContouringCard, hubCategories } from "@/data/treatments-hub";
import Words from "@/components/ui/Words";

type ServiceCard = { title: string; group: string; text?: string };
/** Section background: categories alternate plain/mint; Body & Face Contouring is the dark band. */
type Tone = "plain" | "mint" | "dark";

type ClassValue = string | false | null | undefined;
const cx = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

/** First sentence of a service description, used as the card summary. */
const firstSentence = (text: string) => text.match(/^[\s\S]*?[.?!](?=\s|$)/)?.[0] ?? text;

const sectionId = (path: string) => `cat-${path.split("/").filter(Boolean).pop()}`;

/* ---- Tailwind class sets ---- */
const navLink =
  "inline-flex min-h-11 flex-none items-center gap-2.5 rounded-full pr-[18px] pl-3.5 text-[14px] font-semibold no-underline transition-colors duration-300";

const sectionClass = (tone: Tone) =>
  cx("scroll-mt-[150px] py-24 max-[960px]:py-16", tone === "mint" && "bg-mint", tone === "dark" && "bg-ink text-white");

const introClass = (tone: Tone) =>
  cx(
    "rv sticky top-[170px] flex max-h-[calc(100vh-190px)] flex-col gap-4",
    "[@media(max-height:820px)]:gap-3 [@media(max-height:560px)]:static [@media(max-height:560px)]:max-h-none max-[960px]:static max-[960px]:max-h-none",
    "[&_h3]:text-[40px] [&_h3]:leading-[1.05] [&_h3]:font-semibold [@media(max-height:820px)_and_(min-width:961px)]:[&_h3]:text-[34px] max-[960px]:[&_h3]:text-[32px]",
    "[&_h3_a]:text-inherit [&_h3_a]:no-underline [&_p]:text-[16px] [&_p]:leading-[1.7]",
    tone === "dark" ? "[&_h3_a:hover]:text-gold [&_p]:text-mist" : "[&_h3_a:hover]:text-teal [&_p]:text-muted",
  );

const tileClass = (tone: Tone, isLink: boolean) =>
  cx(
    "rv group/svc relative flex flex-col gap-2.5 rounded-3xl px-6 pt-[22px] pb-6 no-underline transition-[translate,box-shadow,background-color] duration-500 ease-out-soft",
    isLink && "hover:-translate-y-[5px]",
    tone === "dark"
      ? cx("text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.16)]", isLink ? "bg-white/6 hover:bg-white/10 hover:text-white" : "bg-transparent")
      : isLink
        ? cx(
            "bg-white text-ink hover:text-ink hover:shadow-[inset_0_0_0_1.5px_var(--teal),0_26px_50px_-32px_rgba(15,38,36,.5)]",
            tone === "plain" && "shadow-[inset_0_0_0_1.5px_var(--mint-2)]",
          )
        : cx("bg-transparent", tone === "mint" ? "shadow-[inset_0_0_0_1.5px_#C4D8D4]" : "shadow-[inset_0_0_0_1.5px_var(--mint-2)]"),
  );

/** One service card — a link once that page is built (hrefs only lists built pages), plain text until then. */
function ServiceTile({ s, href, tone }: { s: ServiceCard; href?: string; tone: Tone }) {
  const dark = tone === "dark";
  const body = (
    <>
      <span className={cx("pr-12 text-[12px] font-semibold tracking-[.1em] uppercase", dark ? "text-gold" : "text-teal")}>{s.group}</span>
      <h4 className="pr-9 text-[25px] leading-[1.2] font-normal">{s.title}</h4>
      {s.text && <p className={cx("text-[14.5px] leading-[1.6]", dark ? "text-mist" : "text-muted")}>{s.text}</p>}
      {href && (
        <span
          aria-hidden="true"
          className={cx(
            "absolute top-[18px] right-[18px] grid size-[38px] place-items-center rounded-full transition-[rotate,background-color] duration-500 ease-out-soft group-hover/svc:-rotate-45 group-hover/svc:bg-gold",
            dark ? "bg-white/12 group-hover/svc:text-ink" : "bg-mint",
          )}
        >
          <ArrowRight size={16} />
        </span>
      )}
    </>
  );
  return href ? (
    <Link className={tileClass(tone, true)} href={href} data-track="category_service_click" data-track-label={s.title}>
      {body}
    </Link>
  ) : (
    <div className={tileClass(tone, false)}>{body}</div>
  );
}

/**
 * Sticky category nav, then one section per category listing every service it covers, then Body & Face
 * Contouring (a label grouping three standalone pages — not a fifth category).
 */
export default function TreatmentCategories({ hrefs }: { hrefs: Record<string, string> }) {
  const bodyId = "cat-body";
  const sections = hubCategories.map((c) => ({
    id: sectionId(c.hub.path),
    short: c.hub.name.replace(/ (Treatments|& Aesthetics)$/, ""),
    category: c,
    services: c.hub.services.items.map((s) => ({ title: s.title, group: s.group, text: firstSentence(s.text) })),
  }));
  const bodyServices: ServiceCard[] = bodyContouringCard.includes.map((title) => ({
    title,
    group: bodyContouringCard.title,
    text: bodyContouringCard.summaries[title],
  }));
  const grid = "wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-16 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-8";
  const tiles = "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3.5";
  const media = "img relative min-h-24 flex-[0_1_200px] rounded-[26px]";
  const mintLink = cx(navLink, "bg-mint text-ink hover:bg-ink hover:text-white");

  return (
    <div id="categories">
      <nav className="sticky top-[84px] z-40 border-y border-[#E3ECEA] bg-white/97 backdrop-blur-[14px]" aria-label="Treatment categories">
        <div className="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={mintLink}>
              {s.short}
            </a>
          ))}
          <a href={`#${bodyId}`} className={mintLink}>
            Body &amp; Face
          </a>
          <a href="#browse-by-concern" className={cx(navLink, "ml-auto bg-ink text-white hover:bg-teal hover:text-white max-[960px]:ml-0")}>
            Browse by concern <ArrowDown size={15} />
          </a>
        </div>
      </nav>

      <div className="wrap pt-[72px]">
        <div className="rv flex flex-col gap-3.5">
          <span className="kick">Our treatment categories</span>
          <h2 className="h2 text-[54px] leading-[1.02] font-semibold"><Words text="Treatment Offered" /></h2>
        </div>
      </div>

      {sections.map(({ id, category: c, services }, i) => {
        const tone: Tone = i % 2 ? "mint" : "plain";
        return (
          <section key={id} id={id} className={sectionClass(tone)}>
            <div className={grid}>
              <div className={introClass(tone)}>
                <h3>
                  <Link href={c.hub.path} data-track="category_card_click" data-track-label={c.hub.name}>
                    {c.hub.name}
                  </Link>
                </h3>
                <p>{c.text}</p>
                <div className={media} style={{ background: c.tint }}>
                  <Photo src={c.image.src} alt={c.image.alt} sizes="(max-width: 960px) 100vw, 440px" />
                </div>
                <div>
                  <Button href={c.hub.path}>{c.cta}</Button>
                </div>
              </div>
              <div className={tiles}>
                {services.map((s) => (
                  <ServiceTile key={s.title} s={s} href={hrefs[s.title]} tone={tone} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section id={bodyId} className={sectionClass("dark")}>
        <div className={grid}>
          <div className={introClass("dark")}>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold">Standalone services</span>
            <h3>
              <Link href={bodyContouringCard.href} data-track="category_card_click" data-track-label={bodyContouringCard.title}>
                {bodyContouringCard.title}
              </Link>
            </h3>
            <p>{bodyContouringCard.text}</p>
            <div className={media} style={{ background: "linear-gradient(160deg,#F1E4D4,#D2A98F)" }}>
              <Photo src={bodyContouringCard.image.src} alt={bodyContouringCard.image.alt} sizes="(max-width: 960px) 100vw, 440px" objectPosition="72% center" />
            </div>
            <div>
              <Button href={bodyContouringCard.href} variant="b3">
                {bodyContouringCard.cta}
              </Button>
            </div>
          </div>
          <div className={tiles}>
            {bodyServices.map((s) => (
              <ServiceTile key={s.title} s={s} href={hrefs[s.title]} tone="dark" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
