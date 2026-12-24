import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import JsonLd from "@/components/seo/JsonLd";
import { doctors } from "@/data/home";
import { drAkshayaa } from "@/data/doctor-akshayaa";
import { breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";
import Words from "@/components/ui/Words";
import { cx, hb } from "@/components/hub/hb";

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

      <section className="bg-[linear-gradient(180deg,#fff,var(--mint))] pt-11 pb-28 max-[640px]:pt-7 max-[640px]:pb-[72px]">
        <div className="wrap flex flex-col items-start gap-[22px] [&_.h1]:text-[clamp(52px,7vw,96px)] [&_.h1]:leading-[.98] [&>.h1]:max-w-[960px] [&>p]:max-w-[700px] [&>p]:text-[19px] [&>p]:leading-[1.65] [&>p]:text-muted">
          <nav aria-label="Breadcrumb" className={cx("f1", hb.crumbs)}>
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Our Doctors</span>
          </nav>
          <span className="kick f1">The clinical team</span>
          <h1 className="h1">Meet the people involved in your care</h1>
          <p>
            Learn who assesses your concern and how treatment decisions are made at Virtue Aesthetic Clinic, Ambattur.
          </p>
        </div>
        <div className="wrap mt-16 grid gap-6 max-[960px]:mt-6">
          {doctors.map((doctor) => (
            <article key={doctor.name} className="grid grid-cols-[minmax(360px,.82fr)_minmax(0,1.18fr)] overflow-hidden rounded-[34px] bg-white shadow-[0_30px_70px_-52px_rgba(23,53,50,.65)] max-[960px]:grid-cols-[minmax(0,1fr)]">
              {doctor.image ? (
                <figure className="m-0 flex flex-col bg-mint">
                  <div className="img min-h-[280px] flex-1 max-[960px]:flex-none">
                    <Photo src={doctor.image.src} alt={doctor.image.alt} sizes="(max-width: 960px) 100vw, 480px" objectPosition="center 35%" />
                  </div>
                </figure>
              ) : (
                <div className="grid min-h-[260px] place-items-center font-display text-[clamp(56px,7vw,104px)] text-teal max-[960px]:hidden" style={{ background: doctor.bg }} aria-hidden="true">
                  {doctor.initials}
                </div>
              )}
              <div className="flex flex-col items-start justify-center gap-5 p-16 max-[960px]:p-6 [&_.h2]:text-[clamp(44px,5vw,68px)] [&>p]:text-[18px] [&>p]:leading-[1.7] [&>p]:text-muted">
                <span className="kick">{doctor.role}</span>
                <h2 className="h2"><Words text={doctor.name} /></h2>
                <p>{doctor.text}</p>
                <div className="flex flex-wrap gap-3 pt-1.5 max-[640px]:w-full max-[640px]:[&_.btn]:w-full">
                  <BookButton trackLocation="doctors_page" />
                  <Link href={doctor.link} className="btn b2 plain">View Doctor Profile</Link>
                </div>
              </div>
            </article>
          ))}
          <article className="rounded-[34px] bg-white p-16 shadow-[0_30px_70px_-52px_rgba(23,53,50,.65)] max-[960px]:p-6">
            <span className="kick">Clinical Cosmetologist</span>
            <h2 className="h2 mt-2 text-[clamp(36px,5vw,56px)]">{drAkshayaa.name}</h2>
            <p className="mt-3 text-[18px] text-muted">Cares for cosmetic skin concerns alongside the dermatologist.</p>
          </article>
        </div>
      </section>

      <section className="py-28 max-[640px]:py-[76px]">
        <div className="wrap grid grid-cols-2 items-center gap-[72px] max-[960px]:grid-cols-[minmax(0,1fr)] max-[640px]:gap-[42px]">
          <figure className="rv m-0">
            <div className="img h-[560px] rounded-[32px] bg-mint max-[960px]:h-[500px] max-[640px]:h-[340px]">
              <Photo
                src="/images/doctors/skin-assessment-illustration.webp"
                alt="Clinician using a skin diagram to explain an assessment"
                sizes="(max-width: 960px) 100vw, 560px"
              />
            </div>
            <figcaption className="mt-2 text-center text-sm text-muted">AI-generated consultation illustration</figcaption>
          </figure>
          <div className="rv flex flex-col items-start gap-5 [&_.h2]:text-[clamp(42px,5vw,64px)] [&_p]:text-[18px] [&_p]:leading-[1.7] [&_p]:text-muted [&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-3 [&_ul]:p-0 [&_li]:relative [&_li]:pl-6 [&_li]:leading-[1.55] [&_li]:before:absolute [&_li]:before:top-[.55em] [&_li]:before:left-0 [&_li]:before:size-2 [&_li]:before:rounded-full [&_li]:before:bg-gold [&_li]:before:content-['']">
            <span className="kick">At your consultation</span>
            <h2 className="h2"><Words text="The right professional for the concern" /></h2>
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
