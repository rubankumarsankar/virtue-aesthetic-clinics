import ClinicEditorial from "@/components/ui/ClinicEditorial";
import Link from "next/link";
import Image from "next/image";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";
import { Closing, Crumbs, Questions, Title, cx, introButtons, vcActions, vcGrid, vcMint, vcProseSection, vcSection } from "@/components/ui/ClinicPage";

const profileGrid = "vc-profile grid grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] items-center gap-14 pb-20 max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-8 max-[960px]:pb-16";
const archClass = "vc-arch relative aspect-[4/5] rounded-[50%_50%_32px_32px/40%_40%_32px_32px] bg-mint shadow-[0_40px_80px_-40px_#17353280]";
const archCard = "absolute bottom-8 -left-6 grid gap-1 rounded-[20px] bg-white px-5 py-4 text-[14px] leading-[1.35] shadow-[0_16px_40px_-24px_#17353280] max-[640px]:bottom-3 max-[640px]:-left-4";
/** White card on the mint sections. */
const panel = "overflow-auto rounded-[28px] bg-white shadow-[0_24px_48px_-36px_#17353242]";
const listClass = "vc-list m-0 mt-8 grid list-none gap-3.5 p-0 [counter-reset:entry]";
const listItem = cx(
  "relative rounded-[22px] border border-line bg-white pt-[30px] pr-[22px] pb-[22px] pl-[76px] [counter-increment:entry] motion-safe:hover:border-teal",
  "before:absolute before:top-[22px] before:left-[22px] before:grid before:size-10 before:place-items-center before:rounded-xl before:bg-mint before:text-teal before:content-[counter(entry,decimal-leading-zero)]",
  "max-[640px]:before:top-[18px] max-[640px]:before:left-[14px]",
);
const infoRow = "grid grid-cols-[1fr_2fr] gap-8 border-t border-line px-6 py-[18px] max-[960px]:grid-cols-1 max-[960px]:gap-1.5 max-[640px]:px-5";
const cell = "border-b border-mint px-6 py-[18px] align-top max-[960px]:block max-[960px]:w-full max-[960px]:border-0 max-[960px]:px-5 max-[960px]:py-1.5";
const stackedLabel = "max-[960px]:before:mb-1 max-[960px]:before:block max-[960px]:before:font-body max-[960px]:before:text-[12px] max-[960px]:before:leading-[1.3] max-[960px]:before:font-semibold max-[960px]:before:tracking-[.08em] max-[960px]:before:text-muted max-[960px]:before:uppercase max-[960px]:before:content-[attr(data-label)]";
import { clinic } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    path: "/doctors/dr-abinayaa-rm",
    title: "Dr. Abinayaa RM, Dermatologist",
    description: "Read about Dr. Abinayaa RM’s training, research and approach to skin, hair and scalp consultations in Ambattur.",
  }),
  robots: { index: false, follow: true },
};

const registration = "Tamil Nadu Medical Council, No. 167349";
const facts = [
  ["Speciality", "Dermatology, Venereology & Leprosy (MD)"],
  ["Registration", registration + " (2025)"],
  ["Focus", "Acne and acne scars, pigmentation and melasma, hair and scalp conditions"],
  ["Medical reviewer", "Medical reviewer of the health information on this website"],
];

const care = [
  {
    title: "Skin, hair and scalp conditions",
    items: [
      ["Acne and acne scars", ["Acne Treatment", "skin/acne-treatment"], ["Acne Scar Treatment", "skin/acne-scar-treatment"]],
      ["Pigmentation, including melasma", ["Pigmentation Treatment", "skin/pigmentation-treatment"], ["Melasma Treatment", "skin/melasma-treatment"]],
      ["Hair loss and scalp conditions", ["Hair Loss Treatment", "hair/hair-loss-treatment"]],
      ["Common skin conditions, with counselling, a treatment plan and follow-up", ["Skin & Dermatology", "skin"]],
    ],
  },
  {
    title: "Procedures she performs",
    items: [
      ["Laser hair removal", ["Laser Hair Removal", "laser/laser-hair-reduction"]],
      ["Fractional CO2 laser", ["CO2 Laser Treatment", "laser/co2-laser-treatment"]],
      ["Q-switched Nd:YAG laser"],
      ["Microneedling and microneedling radiofrequency (MNRF)", ["RF Microneedling", "laser/rf-microneedling"]],
      ["Chemical peels", ["Chemical Peel Treatment", "skin-rejuvenation/chemical-peel-treatment"]],
      ["PRP and GFC", ["PRP Hair Treatment", "hair/prp-hair-treatment"]],
      ["Acne-scar procedures", ["Acne Scar Treatment", "skin/acne-scar-treatment"]],
    ],
  },
] satisfies { title: string; items: [string, ...[string, string][]][] }[];

const qualifications = [
  ["MBBS", "Tagore Medical College, The Tamil Nadu Dr. M.G.R. Medical University", "2016–2022"],
  ["MD – Dermatology, Venereology & Leprosy", "Karpaga Vinayaga Medical College (Karpaga Vinayaga Institute of Medical Sciences & Research)", "2022–2025"],
  ["Registration", registration + " (MD DVL registered)", "2025"],
];

const questions = [
  { q: "Is Dr. Abinayaa RM a qualified dermatologist?", a: "She holds an MD in Dermatology, Venereology and Leprosy and is registered with the Tamil Nadu Medical Council (Reg. No. 167349)." },
  { q: "What does Dr. Abinayaa RM treat?", a: "She diagnoses and treats skin, hair and scalp conditions, including acne and acne scars, pigmentation and melasma, and hair loss." },
  { q: "Does Dr. Abinayaa perform laser treatments?", a: "Her training includes laser hair removal, fractional CO2 laser and Q-switched Nd:YAG laser, as well as microneedling, MNRF, chemical peels and PRP." },
  { q: "What is a Fellowship in Aesthetic Medicine?", a: "It is additional training in aesthetic procedures taken after a medical degree. Dr. Abinayaa completed hers in 2026, after her MD in dermatology." },
];

export default function DoctorProfile() {
  return <ClinicEditorial page="doctor">
    <section className={cx("wrap vc-intro pt-10", introButtons)}>
      <Crumbs current="Dr. Abinayaa RM" doctor />
      <div className={profileGrid}>
        <div>
          <span className="vc-label">The dermatologist behind your diagnosis</span>
          <h1>Dr. <em>Abinayaa</em> RM<span>– Consultant Dermatologist</span></h1>
          <p>MBBS · MD (Dermatology, Venereology &amp; Leprosy) · Fellowship in Aesthetic Medicine · TNMC Reg. No. 167349</p>
          <div className="vc-tags mt-[22px] flex flex-wrap gap-2.5">
            {["MD Dermatology, Venereology & Leprosy", "Fellowship in Aesthetic Medicine", "TNMC Reg. No. 167349"].map(label =>
              <span key={label} className="inline-flex items-center gap-2 rounded-[40px] border border-line px-4 py-2.5 text-[14px] leading-[1.3] text-ink"><CheckIcon size={16} />{label}</span>)}
          </div>
          <div className={vcActions()}>
            <BookButton trackLocation="doctor_profile" />
            <a href={clinic.whatsapp.href} className="btn b2 plain">Ask a Question on WhatsApp</a>
          </div>
        </div>
        <figure className="m-0 max-[960px]:mx-auto max-[960px]:w-[min(80%,330px)] max-[640px]:max-w-[235px]">
          <div className={archClass}>
            <Image
              src="/images/doctors/abinayaa-profile-illustration.webp"
              alt=""
              fill
              sizes="(max-width: 640px) 235px, (max-width: 960px) 330px, 480px"
              className="rounded-[inherit] object-cover"
            />
            <div className={archCard}><small>Consults in</small><strong>Tamil · English</strong>With prior appointment</div>
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">AI-generated placeholder portrait</figcaption>
        </figure>
      </div>
    </section>
    <section className={cx(vcMint, vcSection())}>
      <div className={cx("wrap vc-summary", vcGrid("grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]"))}>
        <div>
          <Title label="At a glance">Dr. Abinayaa RM at a Glance</Title>
          <p>Dr. Abinayaa RM is a consultant dermatologist at Virtue Aesthetic Clinic in Ambattur, Chennai. She holds an MBBS from Tagore Medical College and an MD in Dermatology, Venereology and Leprosy from Karpaga Vinayaga Medical College (The Tamil Nadu Dr. M.G.R. Medical University), completed in 2025. She is registered with the Tamil Nadu Medical Council (Reg. No. 167349) and holds a Fellowship in Aesthetic Medicine (2026). She treats skin, hair and scalp conditions and performs procedures such as lasers, chemical peels and acne-scar treatments.</p>
        </div>
        <dl className="vc-stack m-0 flex flex-col gap-2.5">{facts.map(([key,value]) => <div key={key} className="rounded-[22px] border border-line bg-white px-6 py-5 text-[16px]"><dt><small>{key}</small></dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>
    <section className={vcProseSection("wide")}>
      <Title label="Her story">From Medical School to Your Consultation</Title>
      <p>Dr. Abinayaa RM trained as a doctor first. After her MBBS at Tagore Medical College, she spent three years in specialist training in Dermatology, Venereology and Leprosy at Karpaga Vinayaga Medical College, a tertiary care centre in Chengalpattu district, and completed her MD in 2025.</p>
      <p>Her research went straight to concerns that bring many people to a dermatologist. She ran a randomised trial comparing fractional CO2 laser alone with CO2 laser combined with platelet-rich plasma (PRP) for acne scars. She also studied how well future doctors understand vitiligo, a condition still surrounded by myths.</p>
      <p>Her work on making numbing creams more effective before skin procedures was awarded at ACSICON 2024, and the paper has been accepted for publication in the Journal of Cutaneous and Aesthetic Surgery (JCAS).</p>
      <p>In 2026 she completed a Fellowship in Aesthetic Medicine, adding aesthetic training to her medical foundation. Today she is the consultant dermatologist at Virtue Aesthetic Clinic, where she diagnoses and treats skin, hair and scalp conditions and reviews the medical information on this website.</p>
    </section>
    <section className={cx(vcSection(), vcMint)}>
      <div className="wrap">
        <Title label="Conditions and procedures">What Dr. Abinayaa Treats</Title>
        <div className="vc-care mt-9 grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">{care.map(group => <article key={group.title} className="rounded-[32px] bg-white p-8 max-[960px]:p-[22px]">
          <h3>{group.title}</h3>
          {group.items.map(([label,...links]) => <div key={label} className="relative mt-3.5 pl-11 text-[16px] text-ink">
            <i className="absolute top-0 left-0 grid size-[31px] place-items-center rounded-full bg-teal text-white"><CheckIcon size={14} /></i>{label}
            <div className="vc-links flex flex-wrap">{links.map(([text,path]) => <Link key={path} href={`/treatments/${path}`} className="mt-2 mr-1.5 inline-block rounded-[22px] bg-mint px-3 py-1 text-[13px] no-underline hover:underline">{text} →</Link>)}</div>
          </div>)}
        </article>)}</div>
      </div>
    </section>
    <section className={cx("wrap", vcSection(), vcGrid())}>
      <div>
        <Title label="Her approach">How She Works</Title>
        <p>In her words, she aims to give “evidence-based, patient-centred dermatological and aesthetic care”. In practice that means:</p>
      </div>
      <ol className={listClass}>
        <li className={listItem}><strong>Diagnosis first.</strong>Your skin, hair or scalp is assessed before any treatment is chosen.</li>
        <li className={listItem}><strong>Counselling and a clear plan.</strong>You understand the condition, the options and what to expect.</li>
        <li className={listItem}><strong>Follow-up.</strong>Progress is reviewed and the plan adjusted where needed.</li>
      </ol>
    </section>
    <section className={cx(vcSection(), vcMint)}>
      <div className="wrap">
        <Title label="Qualifications">Qualifications and Registration</Title>
        <div className={cx("vc-table mt-8", panel)}>
          <table aria-label="Qualifications and registration" className="w-full border-collapse text-left text-[15px] max-[960px]:block">
            <thead className="bg-ink text-[13px] tracking-[.08em] text-gold uppercase max-[960px]:sr-only">
              <tr>{["Qualification", "Institution", "Year"].map((h) => <th key={h} className={cx(cell, "leading-[1.55]")}>{h}</th>)}</tr>
            </thead>
            <tbody className="max-[960px]:block">{qualifications.map(([degree,school,year]) => <tr key={degree} className="hover:bg-[#f6faf9] max-[960px]:block max-[960px]:w-full max-[960px]:py-2 max-[960px]:[&+tr]:border-t-8 max-[960px]:[&+tr]:border-mint">
              <th scope="row" data-label="Qualification" className={cx(cell, stackedLabel)}>{degree}</th>
              <td data-label="Institution" className={cx(cell, stackedLabel, "leading-[1.55]")}>{school}</td>
              <td data-label="Year" className={cx(cell, stackedLabel, "leading-[1.55] whitespace-nowrap")}>{year}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className={cx("wrap", vcSection())}>
      <Title label="Research">Research and Recognition</Title>
      <ol className={listClass}>
        <li className={listItem}>Randomised controlled trial comparing fractional CO2 laser alone with CO2 laser and injected PRP for acne scars at a tertiary care centre in Chengalpattu.</li>
        <li className={listItem}>Cross-sectional study of knowledge and attitudes about vitiligo among undergraduate medical students.</li>
        <li className={listItem}>Paper on microdermabrasion to improve topical anaesthesia in a split-face, placebo-controlled pilot trial. Awarded at ACSICON 2024 and accepted by JCAS.</li>
      </ol>
    </section>
    <section className={cx(vcSection(), vcMint)}>
      <div className={cx("wrap", vcGrid())}>
        <div><Title label="Consultation details">Consult Dr. Abinayaa</Title></div>
        <dl className={cx("vc-faq vc-info m-0", panel)}>
          <div className={infoRow}><dt>Clinic</dt><dd>Virtue Aesthetic Clinic, Ambattur, Chennai (full address on the <Link href="/contact">Contact page</Link>)</dd></div>
          <div className={infoRow}><dt>Days and timings</dt><dd>With prior appointment</dd></div>
          <div className={infoRow}><dt>Languages</dt><dd>Tamil, English</dd></div>
          <div className={infoRow}><dt>Online consultations</dt><dd>With prior appointment</dd></div>
        </dl>
      </div>
    </section>
    <Questions title="Questions About Dr. Abinayaa RM" items={questions} />
    <Closing title="Book a Consultation with Dr. Abinayaa" doctor>Not sure what’s behind your skin or hair concern? Start with a diagnosis. Dr. Abinayaa will assess it, explain your options and plan your care with you.</Closing>
  </ClinicEditorial>;
}
