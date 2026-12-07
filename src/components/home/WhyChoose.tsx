import { homeImages, whys } from "@/data/home";
import Photo from "@/components/ui/Photo";
import BookButton from "@/components/booking/BookButton";
import Words from "@/components/ui/Words";

const bodyText = { fontSize: 16, lineHeight: 1.7, color: "#C9DBD7" } as const;

export default function WhyChoose() {
  const [lead, ...rest] = whys;
  return (
    <section className="sec hx-band hx-spot cv-dark" style={{ paddingBlock: 120, background: "#173532", color: "#fff", overflow: "hidden" }}>
      <div className="cv-glow" aria-hidden="true" style={{ width: 760, height: 760, right: -260, top: -300, opacity: 0.35 }} />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 56, position: "relative", zIndex: 1 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, .9fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick" style={{ color: "#D9B98A" }}>
              Why choose Virtue Aesthetic Clinic?
            </span>
            <h2 className="h2" style={{ fontSize: 56, lineHeight: 1.02 }}>
              <Words text="Why Consider Virtue Aesthetic Clinic for Your" />{" "}
              <em>
                <Words text="Skin & Hair" start={7} />
              </em>{" "}
              <Words text="Concerns?" start={10} />
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p style={bodyText}>
              Finding the right treatment involves more than choosing a procedure. It is important to understand the concern, discuss
              suitable options and know what to expect before proceeding.
            </p>
            <p style={bodyText}>
              At Virtue Aesthetic Clinic, the consultation process is designed to help patients understand their concerns and explore
              treatment options through individual assessment.
            </p>
          </div>
        </div>

        <div className="cv-whyg">
          <article className="cv-wcard wlead wphoto-card rv">
            <div className="img still wlead-media">
              <Photo src={homeImages.why.src} alt={homeImages.why.alt} sizes="(max-width: 960px) 100vw, 600px" objectPosition="center 25%" />
            </div>
            <div className="wbody">
              <span className="wn">0{lead.n}</span>
              <h3>{lead.title}</h3>
              <p>{lead.text}</p>
            </div>
          </article>
          <div className="wlist">
            {rest.map((w) => (
              <article key={w.n} className="cv-wcard rv">
                {w.image && (
                  <span className="img still wside" aria-hidden="true">
                    <Photo src={w.image.src} alt="" sizes="200px" />
                  </span>
                )}
                <span className="wn">0{w.n}</span>
                <div className="wbody">
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
                <span className="wbar" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>

        <div className="rv">
          <BookButton variant="b3">Book Your Consultation</BookButton>
        </div>
      </div>
    </section>
  );
}
