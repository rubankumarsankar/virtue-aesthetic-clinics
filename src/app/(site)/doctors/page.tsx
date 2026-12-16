import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import JsonLd from "@/components/seo/JsonLd";
import { doctors } from "@/data/home";
import { breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/doctors";

export const metadata: Metadata = pageMetadata({
  title: "Our Clinical Team | Virtue Aesthetic Clinic",
  description: "Meet the clinical team at Virtue Aesthetic Clinic in Ambattur and understand how consultations and treatment planning are approached.",
  path,
  absoluteTitle: true,
});

export default function DoctorsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: "Our Clinical Team", description: metadata.description as string }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Doctors", path },
          ]),
        )}
      />

      <section className="ad-doctors-hero">
        <div className="wrap ad-doctors-intro">
          <nav aria-label="Breadcrumb" className="hb-crumbs f1">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Our Doctors</span>
          </nav>
          <span className="kick f1">The clinical team</span>
          <h1 className="h1">Meet the people involved in your care</h1>
          <p>
            Learn who assesses your concern, how treatment decisions are made and which qualifications still need clinic confirmation
            before a detailed profile is published.
          </p>
        </div>
        <div className="wrap ad-doctor-feature">
          {doctors.map((doctor) => (
            <article key={doctor.name} className="ad-doctor-card">
              <div className="ad-doctor-portrait" style={{ background: doctor.bg }} role="img" aria-label={`Professional portrait placeholder for ${doctor.name}`}>
                <span aria-hidden="true">{doctor.initials}</span>
                <small>Approved headshot pending</small>
              </div>
              <div className="ad-doctor-copy">
                <span className="kick">{doctor.role}</span>
                <h2 className="h2">{doctor.name}</h2>
                <p>{doctor.text}</p>
                <div className="ad-doctor-note">
                  A detailed profile will be published after the clinic confirms qualifications, registration and professional details.
                </div>
                <div className="ad-actions">
                  <BookButton trackLocation="doctors_page" />
                  <Link href="/contact" className="btn b2 plain">Contact the Clinic</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ad-team-process">
        <div className="wrap ad-team-grid">
          <div className="ad-team-media img rv">
            <Photo
              src="/images/home/editorial/clinical-assessment.webp"
              alt="Clinician carrying out a focused skin assessment"
              sizes="(max-width: 960px) 100vw, 560px"
            />
          </div>
          <div className="ad-team-copy rv">
            <span className="kick">At your consultation</span>
            <h2 className="h2">The right professional for the concern</h2>
            <p>
              Dermatology concerns, aesthetic goals and device-based treatments do not all require the same assessment. The team reviews
              the concern and directs care to the appropriate professional.
            </p>
            <ul>
              <li>Relevant history and current medicines are reviewed.</li>
              <li>The concern is examined before options are recommended.</li>
              <li>Expected outcomes, limitations, risks and aftercare are discussed.</li>
            </ul>
            <Link href="/about" className="btn b1 plain">How Virtue Approaches Care</Link>
          </div>
        </div>
      </section>
    </>
  );
}
