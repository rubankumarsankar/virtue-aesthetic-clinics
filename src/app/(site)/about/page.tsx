import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/Icons";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/about";

export const metadata: Metadata = pageMetadata({
  title: "About Virtue Aesthetic Clinic, Ambattur | Team & Approach",
  description:
    "Virtue began as a salon brand. In March 2025 it opened a skin and hair aesthetic clinic in Ambattur, Chennai. Read our story and how we care for you.",
  path,
  absoluteTitle: true,
});

const titleWords: [string, boolean?][] = [["About"], ["Virtue", true], ["Aesthetic"], ["Clinic"]];

const team = [
  { name: "Dr. Abinaya RM", role: "Dermatologist", text: "Assesses medical skin, hair and scalp concerns." },
  { name: "Dr. Akshayaa JC", role: "Clinical Cosmetologist", text: "Cares for cosmetic skin concerns." },
];

const faqs = [
  {
    q: "Is Virtue Aesthetic Clinic part of Virtue Salon?",
    a: "Yes. The clinic was set up by the Virtue management as an extension of the Virtue Salon brand. It is dedicated to skin and hair aesthetic care, and your concern is assessed by a clinician before any treatment.",
  },
  { q: "When did Virtue Aesthetic Clinic open?", a: "The clinic opened in Ambattur, Chennai, in March 2025." },
];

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
          faqSchema(faqs, absoluteUrl(path)),
        )}
      />

      {/* hero */}
      <section className="ab-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="hb-crumbs f1">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">About Us</span>
          </nav>
          <div className="ab-hero-grid">
            <div className="ab-hero-copy">
              <span className="kick f1">About us · Ambattur, Chennai</span>
              <h1 className="h1 ab-title">
                {titleWords.map(([word, accent], i) => (
                  <span key={word}>
                    {i > 0 && " "}
                    <span className="w">
                      <span style={{ animationDelay: `${0.12 + i * 0.08}s` }}>{accent ? <em>{word}</em> : word}</span>
                    </span>
                  </span>
                ))}
              </h1>
            </div>
            <div className="ab-hero-aside f2">
              <p className="ab-tagline">A familiar name, a more careful kind of care.</p>
              <p className="ab-sub">Our skin and hair aesthetic clinic in Ambattur, Chennai, opened in March 2025.</p>
              <div className="ab-actions">
                <BookButton trackLocation="about_hero" />
                <Link href="/doctors" className="btn b2 plain" data-track="about_meet_doctors">
                  Meet Our Doctors
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="ab-banner img still">
            <Photo
              src="/images/home/editorial/aesthetic-services.webp"
              alt="Treatment room with an examination bed and equipment"
              sizes="(max-width: 1280px) 100vw, 1216px"
              eager
              objectPosition="center 55%"
            />
          </div>
        </div>
      </section>

      {/* our story */}
      <section className="ab-chapter">
        <div className="wrap ab-chapter-grid">
          <span className="kick ab-chapter-kick rv">Our story</span>
          <div className="ab-prose">
            <h2 className="h2 rv">Our Story</h2>
            <p className="ab-open rv">Virtue started as a salon, a place people came to look and feel their best.</p>
            <p className="rv">
              But caring for your skin and hair is not always a salon job. Acne, pigmentation or hair fall needs someone to look closely,
              ask the right questions and know when a treatment will help and when it won&apos;t.
            </p>
            <p className="rv">
              So in March 2025, the Virtue team opened Virtue Aesthetic Clinic in Ambattur: a dedicated space for skin and hair aesthetic
              care, with doctors on the team. The idea was simple. Make professional aesthetic care, and honest guidance, easier to reach
              for the community we already serve.
            </p>
          </div>
        </div>
      </section>

      <div className="wrap ab-room-wrap">
        <div className="ab-room img still">
          <Photo
            src="/images/home/editorial/why-virtue.webp"
            alt="Clinician reviewing a skin assessment with a patient"
            sizes="(max-width: 1100px) 100vw, 1040px"
            objectPosition="center 40%"
          />
        </div>
      </div>

      {/* what you can expect */}
      <section className="ab-chapter">
        <div className="wrap ab-chapter-grid">
          <span className="kick ab-chapter-kick rv">Your visit</span>
          <div className="ab-prose">
            <h2 className="h2 rv">What You Can Expect From Us</h2>
            <p className="ab-open rv">When you walk in, we want you to feel welcomed, heard and at ease.</p>
            <p className="rv">
              Before anything is suggested, the right clinician looks at your concern and your history. Then we tell you plainly what could
              help, what it can and cannot do, what it costs, the possible risks and the aftercare. You decide in your own time, without
              pressure, and no procedure begins without your consent.
            </p>
          </div>
        </div>
      </section>

      {/* why we sometimes say no */}
      <section className="ab-no">
        <div className="wrap ab-chapter-grid">
          <span className="kick ab-chapter-kick rv">Honest advice</span>
          <div className="ab-prose">
            <h2 className="h2 rv">Why We Sometimes Say No</h2>
            <p className="rv">
              Not every concern needs a treatment, and not every treatment suits every person. If something isn&apos;t right for you, if the
              result you hope for isn&apos;t realistic, or if your concern needs a medical check first, we will tell you. Where it is outside
              what we do, we will point you to the right specialist.
            </p>
            <p className="ab-fill">An honest no is part of good care.</p>
          </div>
        </div>
      </section>

      {/* the people you'll meet */}
      <section className="ab-chapter">
        <div className="wrap ab-chapter-grid">
          <span className="kick ab-chapter-kick rv">Our team</span>
          <div className="ab-prose">
            <h2 className="h2 rv">The People You&apos;ll Meet</h2>
            <p className="rv">
              Medical skin, hair and scalp concerns are assessed by our dermatologist, Dr. Abinaya RM. Dr. Akshayaa JC, our clinical
              cosmetologist, cares for cosmetic skin concerns alongside her. They are supported by clinical staff, nurses and a front-office
              team who look after your appointments and follow-ups.
            </p>
            <ul className="ab-team">
              {team.map((t) => (
                <li key={t.name} className="rv">
                  <span className="ab-team-name">{t.name}</span>
                  <span className="ab-team-role">{t.role}</span>
                  <span className="ab-team-text">{t.text}</span>
                </li>
              ))}
            </ul>
            <div className="rv">
              <Link href="/doctors" className="ab-link" data-track="about_meet_doctors">
                Meet Our Doctors <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* faqs */}
      <section className="ab-faq">
        <div className="wrap">
          <div className="rv ab-faq-head">
            <span className="kick">FAQs</span>
            <h2 className="h2">Questions About Virtue</h2>
          </div>
          <dl className="ab-faq-list">
            {faqs.map((f) => (
              <div key={f.q} className="ab-faq-row rv">
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* closing call to action */}
      <section className="ab-cta-wrap">
        <div className="ab-cta rv">
          <div className="ab-rings" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="ab-cta-in">
            <span className="kick">Next step</span>
            <h2 className="h2">Let&apos;s Start With a Conversation</h2>
            <p>Tell us what&apos;s bothering you. We&apos;ll listen first, explain your options honestly, and leave the decision to you.</p>
            <div className="ab-cta-actions">
              <BookButton variant="b3" trackLocation="about_final" />
              <Link href="/contact" className="btn ab-cta-ghost" data-track="about_contact">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
