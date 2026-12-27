import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import JsonLd from "@/components/seo/JsonLd";
import ClinicEditorial from "@/components/ui/ClinicEditorial";
import { Closing, Crumbs, Questions, Title, cx, introButtons, vcActions, vcGrid, vcMint, vcSection } from "@/components/ui/ClinicPage";
import { DR_AKSHAYAA_APPROVED, DR_AKSHAYAA_PATH, drAkshayaa as doctor } from "@/data/doctor-akshayaa";
import { drAbinayaa } from "@/data/home";
import { hrefForService } from "@/data/hubs";
import { clinic } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, doctorId, graph, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ ...doctor.meta, path: DR_AKSHAYAA_PATH, absoluteTitle: true }),
  ...(!DR_AKSHAYAA_APPROVED && { robots: { index: false, follow: true } }),
};

const personId = doctorId(DR_AKSHAYAA_PATH);
const profile = graph(
  {
    ...webPageSchema({ path: DR_AKSHAYAA_PATH, name: doctor.meta.title, description: doctor.meta.description, type: "ProfilePage" }),
    mainEntity: { "@id": personId },
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Our Doctors", path: "/doctors" },
    { name: doctor.name, path: DR_AKSHAYAA_PATH },
  ]),
  {
    "@type": "Person",
    "@id": personId,
    name: doctor.name,
    jobTitle: doctor.role,
    identifier: { "@type": "PropertyValue", propertyID: "Dental registration number", value: doctor.registration },
    hasCredential: doctor.qualifications.map(([name]) => ({ "@type": "EducationalOccupationalCredential", name })),
    alumniOf: { "@type": "CollegeOrUniversity", name: doctor.college },
    knowsLanguage: doctor.languages,
    worksFor: { "@type": "MedicalClinic", "@id": absoluteUrl("/#clinic"), name: clinic.name },
    url: absoluteUrl(DR_AKSHAYAA_PATH),
  },
);

const dermatologist = <Link href={drAbinayaa.link}>{drAbinayaa.name}</Link>;
const questions = [
  {
    q: "Is Dr. Akshayaa JC a dermatologist?",
    a: <>No. Dr. Akshayaa JC is a dentist (BDS) trained in clinical cosmetology. The clinic’s dermatologist, {dermatologist}, manages skin, hair and scalp conditions that need medical treatment.</>,
  },
  {
    q: "What does a clinical cosmetologist do?",
    a: "A clinical cosmetologist helps with cosmetic concerns such as tanning and dullness, advises on skin care and works alongside a dermatologist who treats medical skin conditions.",
  },
  { q: "Which languages does Dr. Akshayaa JC speak?", a: "She consults in Tamil, English and Telugu." },
  {
    q: "When will I be referred to the dermatologist?",
    a: "If you have severe acne, a scalp infection, psoriasis, an itchy or red rash, warts or an unusual mole, Dr. Akshayaa will refer you to the dermatologist first.",
  },
  { q: "What should I bring to my consultation?", a: "Bring your current medicines, previous prescriptions and any recent test reports." },
];

const consultation = [
  ["Languages", doctor.languages.join(", ")],
  ["Consultation hours", doctor.hours],
  ["Online consultations", "Not available yet"],
  ["What to bring", doctor.bring],
];

function Details({ rows }: { rows: string[][] }) {
  return (
    <dl className="vc-faq vc-info m-0 overflow-hidden rounded-[28px] border border-line bg-white">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[2fr_3fr] gap-6 border-line px-6 py-5 [&+div]:border-t max-[640px]:grid-cols-1 max-[640px]:gap-2">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DrAkshayaaPage() {
  return (
    <ClinicEditorial page="doctor">
      <JsonLd data={profile} />
      <section className={cx("wrap vc-intro pt-10", introButtons)}>
        <Crumbs current={doctor.name} doctor />
        <div className={cx("vc-profile items-center pb-20 max-[960px]:pb-16", vcGrid("grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]"))}>
          <div>
            <span className="vc-label">Virtue Aesthetic Clinic, Ambattur</span>
            <h1>Dr. <em>Akshayaa</em> JC <span>– {doctor.role}</span></h1>
            <p className="text-ink">BDS · Certificate in Clinical Cosmetology · Reg. No. {doctor.registration}</p>
            <p>Dr. Akshayaa works alongside our dermatologist to help with cosmetic skin concerns.</p>
            <div className={cx(vcActions(), "max-[640px]:[&_.btn]:w-full")}>
              <BookButton trackLocation="doctor_profile" />
              <a className="btn b2 plain" href={clinic.whatsapp.href}>Ask a Question on WhatsApp</a>
            </div>
          </div>
          <div className="vc-arch relative aspect-[4/5] w-full rounded-[50%_50%_32px_32px/40%_40%_32px_32px] bg-mint shadow-[0_40px_80px_-40px_#17353280] max-[960px]:mx-auto max-[960px]:max-w-[330px] max-[640px]:max-w-[260px]">
            <Image src={doctor.image.src} alt={doctor.image.alt} fill sizes="(max-width: 640px) 260px, (max-width: 960px) 330px, 440px" className="rounded-[inherit] object-cover" />
            <div className="absolute bottom-8 -left-6 grid gap-1 rounded-[20px] bg-white px-5 py-4 text-sm shadow-[0_16px_40px_-24px_#17353280] max-[640px]:bottom-3 max-[640px]:-left-3">
              <small>Consults in</small>
              <strong>{doctor.languages.join(" · ")}</strong>
              {doctor.hours}
            </div>
          </div>
        </div>
      </section>

      <section className={cx(vcMint, vcSection())}>
        <div className={cx("wrap vc-summary", vcGrid())}>
          <h2>Dr. Akshayaa JC at a Glance</h2>
          <div>
            <p>Dr. Akshayaa JC is a clinical cosmetologist and aesthetic trainer at Virtue Aesthetic Clinic in Ambattur, Chennai. She holds a BDS degree from {doctor.college}.</p>
            <p>She has practised cosmetology since 2020 and joined Virtue in September 2026. She works alongside consultant dermatologist {dermatologist} and consults in Tamil, English and Telugu.</p>
          </div>
        </div>
      </section>

      <section className={cx("wrap", vcSection(), vcGrid())}>
        <div>
          <Title label="Training">Qualifications and Registration</Title>
        </div>
        <Details rows={[...doctor.qualifications, ["Dental registration", `Reg. No. ${doctor.registration}`]]} />
      </section>

      <section className={cx(vcSection(), vcMint)}>
        <div className={cx("wrap", vcGrid())}>
          <div>
            <h2>Experience</h2>
            <p>Dr. Akshayaa also provides dental and cosmetology consultations outside Virtue.</p>
          </div>
          <Details rows={doctor.experience} />
        </div>
      </section>

      <section className={cx("wrap", vcSection(), vcGrid())}>
        <div>
          <Title label="Cosmetic skin care">Skin Concerns Dr. Akshayaa Helps With</Title>
          <p>Patients most often see Dr. Akshayaa for cosmetic skin concerns. When a skin or scalp condition needs medical treatment, the dermatologist leads your care.</p>
        </div>
        <ul className="m-0 list-none p-0">
          {doctor.concerns.map(({ title, treatments }) => (
            <li key={title} className="border-b border-line py-5">
              <h3>{title}</h3>
              <div className="mt-2 flex flex-wrap gap-x-5">
                {treatments.map((treatment) => (
                  <Link key={treatment} className="py-2 text-base underline" href={hrefForService(treatment)}>{treatment}</Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={cx(vcSection(), vcMint)}>
        <div className={cx("wrap", vcGrid())}>
          <div>
            <Title label="Her approach">How Dr. Akshayaa Works</Title>
            {DR_AKSHAYAA_APPROVED && (
              <>
                <h3>Why she chose cosmetology</h3>
                <blockquote className="mx-0 italic">“Helping people with their cosmetic concerns gives me immense happiness, because it helps them feel more confident.”</blockquote>
              </>
            )}
          </div>
          <div className="grid gap-7 [&_h3]:mb-2">
            {doctor.approach.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div>
              <h3>Aftercare she gives most often</h3>
              <ul className="m-0 grid gap-2 pl-5 text-[17px]">
                {doctor.aftercare.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={cx("wrap", vcSection("pt-[100px] max-[960px]:pt-16"), vcGrid())}>
        <h2>Consultation Details</h2>
        <Details rows={consultation} />
      </section>
      <Questions title="Frequently Asked Questions About Dr. Akshayaa JC" items={questions} />
      <Closing title="Book a Consultation in Ambattur" doctor>
        Tell us your skin concern. We’ll assess your skin first. If you need medical treatment, the dermatologist will lead your care.
      </Closing>
    </ClinicEditorial>
  );
}
