import Link from "next/link";
import { blogs, PATIENT_STORIES_PUBLISHED } from "@/data/home";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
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
    <div style={{ display: "flex", flexDirection: "column" }}>
      {blogs.map((b) => (
        <Link
          key={b.title}
          href="/blogs/"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            padding: "16px 0",
            borderTop: "1px solid #C4D8D4",
            textDecoration: "none",
            font: "400 22px/1.2 var(--display)",
          }}
        >
          {b.title} <ArrowUpRight size={18} />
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
      <Button href="/blogs/" variant="b2">
        Explore More Articles
      </Button>
    </div>
  );
}
