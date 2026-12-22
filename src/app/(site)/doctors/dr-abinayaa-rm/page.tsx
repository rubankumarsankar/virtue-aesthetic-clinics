import ClinicEditorial from "@/components/ui/ClinicEditorial";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { CheckIcon } from "@/components/ui/Icons";
import { Closing, Crumbs, Questions, Title } from "@/components/ui/ClinicPage";
import { clinic } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    path: "/doctors/dr-abinayaa-rm",
    title: "Dr. Abinayaa RM, Consultant Dermatologist",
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
    <section className="wrap vc-intro">
      <Crumbs current="Dr. Abinayaa RM" doctor />
      <div className="vc-profile">
        <div>
          <span className="vc-label">The dermatologist behind your diagnosis</span>
          <h1>Dr. <em>Abinayaa</em> RM<span>– Consultant Dermatologist</span></h1>
          <p>MBBS · MD (Dermatology, Venereology &amp; Leprosy) · Fellowship in Aesthetic Medicine · TNMC Reg. No. 167349</p>
          <div className="vc-tags">
            {["MD Dermatology, Venereology & Leprosy", "Fellowship in Aesthetic Medicine", "TNMC Reg. No. 167349"].map(label =>
              <span key={label}><CheckIcon size={16} />{label}</span>)}
          </div>
          <div className="vc-actions">
            <BookButton trackLocation="doctor_profile" />
            <a href={clinic.whatsapp.href} className="btn b2 plain">Ask a Question on WhatsApp</a>
          </div>
        </div>
        <div className="vc-arch">
          <span aria-hidden="true">AR</span>
          <div><small>Consults in</small><strong>Tamil · English</strong>With prior appointment</div>
        </div>
      </div>
    </section>
    <section className="vc-mint vc-section">
      <div className="wrap vc-grid vc-summary">
        <div>
          <Title label="At a glance">Dr. Abinayaa RM at a Glance</Title>
          <p>Dr. Abinayaa RM is a consultant dermatologist at Virtue Aesthetic Clinic in Ambattur, Chennai. She holds an MBBS from Tagore Medical College and an MD in Dermatology, Venereology and Leprosy from Karpaga Vinayaga Medical College (The Tamil Nadu Dr. M.G.R. Medical University), completed in 2025. She is registered with the Tamil Nadu Medical Council (Reg. No. 167349) and holds a Fellowship in Aesthetic Medicine (2026). She treats skin, hair and scalp conditions and performs procedures such as lasers, chemical peels and acne-scar treatments.</p>
        </div>
        <dl className="vc-stack">{facts.map(([key,value]) => <div key={key}><dt><small>{key}</small></dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>
    <section className="vc-prose vc-section">
      <Title label="Her story">From Medical School to Your Consultation</Title>
      <p>Dr. Abinayaa RM trained as a doctor first. After her MBBS at Tagore Medical College, she spent three years in specialist training in Dermatology, Venereology and Leprosy at Karpaga Vinayaga Medical College, a tertiary care centre in Chengalpattu district, and completed her MD in 2025.</p>
      <p>Her research went straight to concerns that bring many people to a dermatologist. She ran a randomised trial comparing fractional CO2 laser alone with CO2 laser combined with platelet-rich plasma (PRP) for acne scars. She also studied how well future doctors understand vitiligo, a condition still surrounded by myths.</p>
      <p>Her work on making numbing creams more effective before skin procedures was awarded at ACSICON 2024, and the paper has been accepted for publication in the Journal of Cutaneous and Aesthetic Surgery (JCAS).</p>
      <p>In 2026 she completed a Fellowship in Aesthetic Medicine, adding aesthetic training to her medical foundation. Today she is the consultant dermatologist at Virtue Aesthetic Clinic, where she diagnoses and treats skin, hair and scalp conditions and reviews the medical information on this website.</p>
    </section>
    <section className="vc-section vc-mint">
      <div className="wrap">
        <Title label="Conditions and procedures">What Dr. Abinayaa Treats</Title>
        <div className="vc-care">{care.map(group => <article key={group.title}>
          <h3>{group.title}</h3>
          {group.items.map(([label,...links]) => <div key={label}>
            <i><CheckIcon size={14} /></i>{label}
            <div className="vc-links">{links.map(([text,path]) => <Link key={path} href={`/treatments/${path}`}>{text} →</Link>)}</div>
          </div>)}
        </article>)}</div>
      </div>
    </section>
    <section className="wrap vc-section vc-grid">
      <div>
        <Title label="Her approach">How She Works</Title>
        <p>In her words, she aims to give “evidence-based, patient-centred dermatological and aesthetic care”. In practice that means:</p>
      </div>
      <ol className="vc-list">
        <li><strong>Diagnosis first.</strong>Your skin, hair or scalp is assessed before any treatment is chosen.</li>
        <li><strong>Counselling and a clear plan.</strong>You understand the condition, the options and what to expect.</li>
        <li><strong>Follow-up.</strong>Progress is reviewed and the plan adjusted where needed.</li>
      </ol>
    </section>
    <section className="vc-section vc-mint">
      <div className="wrap">
        <Title label="Qualifications">Qualifications and Registration</Title>
        <div className="vc-table">
          <table aria-label="Qualifications and registration">
            <thead><tr><th>Qualification</th><th>Institution</th><th>Year</th></tr></thead>
            <tbody>{qualifications.map(([degree,school,year]) => <tr key={degree}><th scope="row" data-label="Qualification">{degree}</th><td data-label="Institution">{school}</td><td data-label="Year">{year}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="wrap vc-section">
      <Title label="Research">Research and Recognition</Title>
      <ol className="vc-list">
        <li>Randomised controlled trial comparing fractional CO2 laser alone with CO2 laser and injected PRP for acne scars at a tertiary care centre in Chengalpattu.</li>
        <li>Cross-sectional study of knowledge and attitudes about vitiligo among undergraduate medical students.</li>
        <li>Paper on microdermabrasion to improve topical anaesthesia in a split-face, placebo-controlled pilot trial. Awarded at ACSICON 2024 and accepted by JCAS.</li>
      </ol>
    </section>
    <section className="vc-section vc-mint">
      <div className="wrap vc-grid">
        <div><Title label="Consultation details">Consult Dr. Abinayaa</Title></div>
        <dl className="vc-faq vc-info">
          <div><dt>Clinic</dt><dd>Virtue Aesthetic Clinic, Ambattur, Chennai (full address on the <Link href="/contact">Contact page</Link>)</dd></div>
          <div><dt>Days and timings</dt><dd>With prior appointment</dd></div>
          <div><dt>Languages</dt><dd>Tamil, English</dd></div>
          <div><dt>Online consultations</dt><dd>With prior appointment</dd></div>
        </dl>
      </div>
    </section>
    <Questions title="Questions About Dr. Abinayaa RM" items={questions} />
    <Closing title="Book a Consultation with Dr. Abinayaa" doctor>Not sure what’s behind your skin or hair concern? Start with a diagnosis. Dr. Abinayaa will assess it, explain your options and plan your care with you.</Closing>
  </ClinicEditorial>;
}
