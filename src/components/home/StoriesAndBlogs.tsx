import Link from "next/link";
import { blogs, homeImages, PATIENT_STORIES_PUBLISHED } from "@/data/home";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";

const cardTitle = { fontSize: 44, lineHeight: 1.05, fontWeight: 600 } as const;

/**
 * Patient stories + Phase 2 blog teaser. The stories card stays unpublished until genuine, permissioned
 * feedback is supplied (PATIENT_STORIES_PUBLISHED); the blog card then fills the row on its own.
 */
export default function StoriesAndBlogs() {
  return (
    <section id={PATIENT_STORIES_PUBLISHED ? "stories" : undefined} className="sec" style={{ paddingBlock: 120 }}>
      {PATIENT_STORIES_PUBLISHED ? (
        <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 28 }}>
          <PatientStoriesCard />
          <BlogsCard />
        </div>
      ) : (
        <div className="wrap">
          <BlogsCard wide />
        </div>
      )}
    </section>
  );
}

function PatientStoriesCard() {
  return (
    <div
      className="rv card-pad"
      style={{
        background: "#173532",
        color: "#fff",
        borderRadius: 32,
        padding: 48,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        justifyContent: "space-between",
        minHeight: 440,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <span className="kick" style={{ color: "#D9B98A" }}>
          Patient stories
        </span>
        <h2 className="h2" style={cardTitle}>
          <Words text="Patient Experiences at Virtue Aesthetic Clinic" />
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "#C9DBD7" }}>
          Every patient&apos;s experience is different. Read feedback shared by patients about their consultations and experiences at
          Virtue Aesthetic Clinic.
        </p>
      </div>
      <div className="img still story-pic">
        <Photo src={homeImages.testimonial.src} alt={homeImages.testimonial.alt} sizes="360px" />
      </div>
      {/* Add approved, permissioned patient feedback here — faithful to what the patient said, no implied typical outcomes. */}
      <div>
        <Button href="/patient-stories/" variant="b3">
          Read Patient Stories
        </Button>
      </div>
    </div>
  );
}

function BlogsCard({ wide = false }: { wide?: boolean }) {
  const intro = (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <span className="kick">Learn</span>
      <h2 className="h2" style={cardTitle}>
        <Words text="Learn More About Your Skin & Hair" />
      </h2>
      <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A5F5C" }}>
        Understanding your skin and hair concerns can help you have more informed conversations during a consultation. Explore
        educational articles covering common skin conditions, hair concerns, aesthetic procedures and treatment-related questions.
      </p>
      {wide && <ExploreArticles />}
    </div>
  );

  // Phase 2: suggested topics only — every card points to the /blogs/ placeholder until articles are published.
  const list = (
    <div className="blog-g">
      {blogs.map((b, i) => (
        <Link key={b.title} href={b.link} className="blog-card rv">
          <span className="img still blog-media" aria-hidden="true">
            <Photo src={b.image.src} alt={b.image.alt} sizes="(max-width: 960px) 100vw, 340px" objectPosition="center 30%" />
          </span>
          <span className="blog-tag">
            0{i + 1} · {b.tag}
          </span>
          <span className="blog-t">{b.title}</span>
          <span className="blog-go" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <div
      id="blogs"
      className={`rv card-pad${wide ? " learn-wide" : ""}`}
      style={{
        background: "#EEF4F2",
        borderRadius: 32,
        padding: 48,
        ...(!wide && { display: "flex", flexDirection: "column", gap: 20 }),
      }}
    >
      {intro}
      {list}
      {!wide && <ExploreArticles />}
    </div>
  );
}

function ExploreArticles() {
  return (
    <div>
      <Button href="/treatments" variant="b2">
        Explore Treatment Guides
      </Button>
    </div>
  );
}
