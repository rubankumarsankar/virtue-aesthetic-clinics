import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";
import { homeImages } from "@/data/home";

const marquee = [
  { text: "Book a consultation" },
  { text: "Virtue", accent: true },
  { text: "Book a consultation" },
  { text: "Virtue", accent: true },
];

export default function FinalCta() {
  return (
    <section id="book" className="hx-band hx-spot cv-dark" style={{ background: "#173532", color: "#fff", overflow: "clip", paddingTop: 110 }}>
      <div className="cv-glow" aria-hidden="true" style={{ width: 900, height: 900, left: "50%", top: -300, marginLeft: -450, opacity: 0.35 }} />
      {/* fc-banner: its opacity lives in home-motion.css, which brightens it inside .hfx */}
      <div className="img still fc-banner absolute top-0 right-0 z-0 h-[340px] w-[min(42vw,560px)] [mask:linear-gradient(90deg,transparent,#000_55%)] max-[960px]:hidden" aria-hidden="true">
        <Photo src={homeImages.cta.src} alt="" sizes="420px" objectPosition="right center" />
      </div>
      <div
        className="wrap rv"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24, paddingBottom: 72, position: "relative", zIndex: 1 }}
      >
        <span className="kick" style={{ color: "#D9B98A" }}>
          Begin with a conversation
        </span>
        <h2 className="h2" style={{ fontSize: 68, lineHeight: 1, maxWidth: 1000 }}>
          <Words text="Take the First Step Towards Understanding Your" />{" "}
          <em>
            <Words text="Skin & Hair" start={7} />
          </em>{" "}
          <Words text="Concerns" start={10} />
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: "#C9DBD7", maxWidth: 700 }}>
          Whether you are exploring options for a skin condition, hair concern or aesthetic procedure, begin with a conversation.
          Contact Virtue Aesthetic Clinic to arrange a consultation and understand the options that may be suitable for you.
        </p>
        <BookButton variant="b3" style={{ minHeight: 60 }} iconStyle={{ width: 42, height: 42 }} iconSize={18}>
          Book a Consultation
        </BookButton>
      </div>
      <div aria-hidden="true" className="relative z-1 overflow-hidden pb-10">
        <div className="bigm">
          {marquee.map((m, i) => (
            <span
              key={i}
              className={`pr-[60px] font-display text-[150px] leading-none font-semibold tracking-[-.02em] whitespace-nowrap max-[960px]:text-[80px] max-[640px]:text-[64px] ${
                m.accent ? "text-gold italic" : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.35)]"
              }`}
            >
              {m.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
