import ClinicEditorial from "@/components/ui/ClinicEditorial";
import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import ClinicInterior from "@/components/ui/ClinicInterior";
import { Closing, Crumbs, Questions, Title, cx, introButtons, vcActions, vcMint, vcProse, vcProseSection, vcSection } from "@/components/ui/ClinicPage";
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

      <ClinicEditorial page="about">
        <section className={cx("wrap vc-intro pt-10", introButtons)}>
          <Crumbs current="About Us" spacing="about" />
          <span className="vc-label">About Us · Ambattur, Chennai</span>
          <h1>About <em>Virtue</em><br /> Aesthetic Clinic</h1>
          <p className="vc-lead">A familiar name, a more careful kind of care.</p>
          <p>Our skin and hair aesthetic clinic in Ambattur, Chennai, opened in March 2025.</p>
          <div className={vcActions("mt-[26px]")}>
            <BookButton trackLocation="about_hero" />
            <Link className="btn b2 plain" href="/doctors">Meet Our Doctors</Link>
          </div>
          <ClinicInterior />
        </section>
        <section className={vcProseSection()}>
          <Title label="Our story">Our Story</Title>
          <p>Virtue started as a salon, a place people came to look and feel their best.</p>
          <p>But caring for your skin and hair is not always a salon job. Acne, pigmentation or hair fall needs someone to look closely, ask the right questions and know when a treatment will help and when it won’t.</p>
          <p>So in March 2025, the Virtue team opened Virtue Aesthetic Clinic in Ambattur, a dedicated space for skin and hair aesthetic care, with doctors on the team. The idea was simple. Make professional aesthetic care, and honest guidance, easier to reach for the community we already serve.</p>
        </section>
        <div className="wrap"><ClinicInterior waiting /></div>
        <section className={vcProseSection()}>
          <Title label="Your visit">What You Can Expect From Us</Title>
          <p>When you walk in, we want you to feel welcomed, heard and at ease.</p>
          <p>Before anything is suggested, the right clinician looks at your concern and your history. Then we tell you plainly what could help, what it can and cannot do, what it costs, the possible risks and the aftercare. You decide in your own time, without pressure, and no procedure begins without your consent.</p>
        </section>
        <section className={cx(vcMint, vcSection("py-[110px] max-[960px]:py-16"))}>
          <div className={vcProse()}>
            <Title label="Honest advice">Why We Sometimes Say No</Title>
            <p>Not every concern needs a treatment, and not every treatment suits every person. If something isn’t right for you, if the result you hope for isn’t realistic, or if your concern needs a medical check first, we will tell you. Where it is outside what we do, we will point you to the right specialist. An honest no is part of good care.</p>
          </div>
        </section>
        <section className={vcProseSection()}>
          <Title label="Our team">The People You’ll Meet</Title>
          <p>Our dermatologist, Dr. Abinayaa RM, assesses medical skin, hair and scalp concerns. Dr. Akshayaa JC, our clinical cosmetologist, cares for cosmetic skin concerns alongside her. They are supported by clinical staff, nurses and a front-office team who look after your appointments and follow-ups.</p>
        </section>
        <Questions title="Questions About Virtue" items={faqs} />
        <Closing title="Let’s Start With a Conversation">Tell us what’s bothering you. We’ll listen first, explain your options honestly, and leave the decision to you.</Closing>
      </ClinicEditorial>
    </>
  );
}
