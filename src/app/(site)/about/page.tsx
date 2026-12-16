import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import { CheckIcon } from "@/components/ui/Icons";
import JsonLd from "@/components/seo/JsonLd";
import { clinic } from "@/data/site";
import { pillars } from "@/data/home";
import { breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/about";

export const metadata: Metadata = pageMetadata({
  title: "About Virtue Aesthetic Clinic in Ambattur",
  description:
    "Learn how Virtue Aesthetic Clinic in Ambattur approaches skin, hair and aesthetic care through assessment, clear explanations and personalised planning.",
  path,
  absoluteTitle: true,
});

const principles = [
  ["Assessment before treatment", "The concern, relevant history and suitability are considered before options are discussed."],
  ["Clear, realistic guidance", "The purpose, limitations, possible risks and aftercare of a treatment should be understood before deciding."],
  ["Care planned for the individual", "Recommendations depend on the person, the concern and the findings of the consultation."],
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: "About Virtue Aesthetic Clinic", description: metadata.description as string, type: "AboutPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path },
          ]),
        )}
      />

      <section className="ad-hero">
        <div className="wrap ad-hero-grid">
          <div className="ad-hero-copy">
            <nav aria-label="Breadcrumb" className="hb-crumbs f1">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">About Us</span>
            </nav>
            <span className="kick f1">Virtue Aesthetic Clinic, Ambattur</span>
            <h1 className="h1 ad-title">
              Care that starts with <em>understanding</em> your concern
            </h1>
            <p className="ad-lead">
              Virtue brings skin, hair and aesthetic consultation services together in one clinic, with an emphasis on assessment,
              informed choices and realistic expectations.
            </p>
            <div className="ad-actions">
              <BookButton trackLocation="about_hero" />
              <Link href="/treatments" className="btn b2 plain">Explore Treatments</Link>
            </div>
          </div>
          <div className="ad-hero-media img">
            <Photo
              src="/images/home/01-hero/consultation.webp"
              alt="Clinician discussing a skin concern with a patient during a consultation"
              sizes="(max-width: 960px) 100vw, 620px"
              eager
              objectPosition="center 35%"
            />
          </div>
        </div>
      </section>

      <section className="ad-principles">
        <div className="wrap ad-principles-grid">
          <div className="ad-sticky">
            <span className="kick">How care is approached</span>
            <h2 className="h2">A thoughtful path from concern to decision</h2>
          </div>
          <div className="ad-principle-list">
            {principles.map(([title, text], index) => (
              <article key={title} className="ad-principle rv">
                <span className="ad-index">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ad-story">
        <div className="wrap ad-story-grid">
          <div className="ad-story-media img">
            <Photo
              src="/images/home/01-hero/clinic-interior.webp"
              alt="Calm clinic reception and waiting area"
              sizes="(max-width: 960px) 100vw, 560px"
              objectPosition="center 45%"
            />
          </div>
          <div className="ad-story-copy rv">
            <span className="kick">The clinic</span>
            <h2 className="h2">Skin, hair and aesthetic care in Ambattur</h2>
            <p>
              The clinic supports people researching dermatology, hair, laser, rejuvenation and body-contouring options. A consultation
              is the starting point for understanding which approach may be suitable.
            </p>
            <address>
              <span>{clinic.address}</span>
              <span>{clinic.hours}</span>
            </address>
            <Link href="/contact" className="btn b1 plain">Contact and Directions</Link>
          </div>
        </div>
      </section>

      <section className="ad-pillars">
        <div className="wrap">
          <div className="ad-section-head rv">
            <span className="kick">What you can expect</span>
            <h2 className="h2">A clearer consultation experience</h2>
          </div>
          <div className="ad-pillar-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="ad-pillar rv">
                <div className="ad-pillar-media img">
                  <Photo src={pillar.image.src} alt={pillar.image.alt} sizes="(max-width: 640px) 100vw, 300px" />
                </div>
                <div className="ad-pillar-body">
                  <span className="ad-check"><CheckIcon size={16} /></span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ad-final">
        <div className="wrap ad-final-inner">
          <div>
            <span className="kick">Your next step</span>
            <h2 className="h2">Start with a conversation about your concern</h2>
          </div>
          <BookButton variant="b3" trackLocation="about_final" />
        </div>
      </section>
    </>
  );
}
