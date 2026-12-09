import BookButton from "@/components/booking/BookButton";
import RotatingBadge from "@/components/booking/RotatingBadge";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { homeImages } from "@/data/home";

const headline = [
  { word: "Understand", delay: ".1s" },
  { word: "Your", delay: ".17s" },
  { word: "Skin.", delay: ".24s" },
  { word: "Then", delay: ".31s", accent: true },
  { word: "Choose", delay: ".38s" },
  { word: "Your", delay: ".45s" },
  { word: "Care.", delay: ".52s" },
];

export default function Hero() {
  return (
    <section id="top" className="sec hx-hero" style={{ paddingBlock: "56px 100px", overflow: "hidden" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 26 }}>
        <span className="kick f1" style={{ animationDelay: ".05s" }}>
          Dermatologist-Led Skin &amp; Aesthetic Care in Ambattur
        </span>
        <h1 className="h1" style={{ fontSize: "clamp(52px, 7vw, 108px)", lineHeight: 0.95, maxWidth: 1120 }}>
          {headline.map(({ word, delay, accent }, i) => (
            <span key={`${word}-${i}`}>
              {i > 0 && " "}
              <span className="w">
                <span style={{ animationDelay: delay, ...(accent && { color: "#316863", fontStyle: "italic" }) }}>{word}</span>
              </span>
            </span>
          ))}
        </h1>
        <p className="f1" style={{ fontSize: "clamp(17px, 1.35vw, 20px)", lineHeight: 1.62, color: "#4A5F5C", maxWidth: 700 }}>
          Consultations at Virtue Aesthetic Clinic begin with a dermatologist-led assessment, so you understand your skin, hair or
          aesthetic concern, and the options that may suit you, before deciding anything.
        </p>
        <div className="f2" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          <BookButton trackLocation="hero" />
          <Button href="/treatments" variant="b2">
            Explore Treatments
          </Button>
        </div>
      </div>

      <div className="wrap f3" style={{ position: "relative", marginTop: 72 }}>
        <div
          className="hero-imgs"
          style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)", gap: 20, alignItems: "end" }}
        >
          <div className="img arch bob" style={{ height: 400, marginTop: 80 }}>
            <Photo
              src={homeImages.heroLeft.src}
              alt={homeImages.heroLeft.alt}
              sizes="(max-width: 960px) 100vw, 360px"
            />
          </div>
          <div className="img still" style={{ height: 500, borderRadius: 36, background: "linear-gradient(160deg,#B9D3CD,#6FA39B)" }}>
            <Photo
              src={homeImages.hero.src}
              alt={homeImages.hero.alt}
              sizes="(max-width: 960px) 100vw, 640px"
              objectPosition="center 35%"
              eager
            />
          </div>
          <div
            className="img arch bob"
            style={{ height: 400, marginTop: 80, animationDelay: "-3.5s", background: "linear-gradient(160deg,#F1E4D4,#E2C3A3)" }}
          >
            <Photo
              src={homeImages.heroRight.src}
              alt={homeImages.heroRight.alt}
              sizes="(max-width: 960px) 100vw, 360px"
            />
          </div>
        </div>
        <span className="cv-chip hero-chip" style={{ left: "30%", bottom: 40 }}>
          <i />
          Consultations by appointment
        </span>
        <span className="cv-chip hero-chip" style={{ right: "26%", top: 60, animationDelay: "-3.5s" }}>
          <i />
          Ambattur, Chennai
        </span>
        <RotatingBadge id="ring-home" trackLocation="hero_badge" style={{ left: "50%", top: -74, marginLeft: -74 }} />
      </div>

      {/* slow rotating glow behind the hero (last child so the scroll-linked headline rule still matches) */}
      <div className="cv-glow" aria-hidden="true" style={{ width: 1000, height: 1000, left: "50%", top: -560, marginLeft: -500, zIndex: -1 }} />
    </section>
  );
}
