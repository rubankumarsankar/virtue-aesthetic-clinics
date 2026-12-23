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
      className="rv card-pad flex min-h-[440px] flex-col justify-between gap-5 rounded-[32px] bg-ink p-12 text-white max-[640px]:px-6 max-[640px]:py-8"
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
      <div className="img still relative aspect-[182/119] w-full max-w-[360px] overflow-hidden rounded-[20px]">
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
    <div className="blog-g grid grid-cols-2 gap-3.5 max-[640px]:grid-cols-1">
      {blogs.map((b) => (
        <Link
          key={b.title}
          href={b.link}
          className="blog-card rv group/blog relative isolate flex min-h-[230px] flex-col justify-end gap-2 overflow-hidden rounded-3xl bg-ink p-[22px] text-white no-underline hover:text-white hover:shadow-[0_30px_56px_-34px_rgba(15,38,36,.6)] max-[640px]:min-h-[200px]"
        >
          <span className="img still blog-media absolute inset-0 z-[-1] after:bg-[linear-gradient(180deg,rgba(15,38,36,.05)_15%,rgba(15,38,36,.55)_55%,#0F2624_100%)]" aria-hidden="true">
            <Photo src={b.image.src} alt={b.image.alt} sizes="(max-width: 960px) 100vw, 340px" objectPosition="center 30%" />
          </span>
          <span className="text-[12px] font-semibold tracking-[.1em] text-gold uppercase">
            {b.tag}
          </span>
          <span className="max-w-[92%] font-display text-[21px] leading-[1.15] font-normal">{b.title}</span>
          <span className="blog-go absolute top-4 right-4 grid size-[38px] place-items-center rounded-full bg-[rgba(255,255,255,.16)] backdrop-blur-[8px] group-hover/blog:bg-gold group-hover/blog:text-ink" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <div
      id="blogs"
      className={`rv card-pad rounded-[32px] bg-mint p-12 max-[640px]:px-6 max-[640px]:py-8 ${
        wide ? "grid grid-cols-2 items-center gap-x-14 gap-y-5 max-[960px]:grid-cols-1" : "flex flex-col gap-5"
      }`}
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
