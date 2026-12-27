import type { Metadata } from "next";
import Link from "next/link";
import ClinicEditorial from "@/components/ui/ClinicEditorial";
import { Crumbs, cx, vcProse, vcSection } from "@/components/ui/ClinicPage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, webPageSchema } from "@/lib/seo";
import { publicClinic } from "@/lib/settings";

const path = "/privacy-policy";
/** Change this whenever the policy changes, e.g. when analytics or a new form is added. */
const LAST_UPDATED = "27 December 2026";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Virtue Aesthetic Clinic, Ambattur, uses the details you send through our enquiry and booking forms, and how to have them corrected or deleted.",
  path,
});

export default async function PrivacyPolicyPage() {
  const clinic = await publicClinic();
  const { emailContact, phone, address } = clinic;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: "Privacy Policy", description: metadata.description as string, type: "WebPage" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path },
          ]),
        )}
      />

      <ClinicEditorial page="policy">
        <section className="wrap vc-intro pt-10">
          <Crumbs current="Privacy Policy" spacing="about" />
          <span className="vc-label">Last updated {LAST_UPDATED}</span>
          <h1>Privacy <em>Policy</em></h1>
          <p className="vc-lead">
            What we receive when you contact us through this website, what we use it for, and what you can ask us to do with it.
          </p>
        </section>

        <section className={cx(vcProse(), vcSection("pt-6 pb-27.5 max-[960px]:pb-16"))}>
          <h2>What we collect</h2>
          <p>When you send an enquiry or a booking request, we receive:</p>
          <ul>
            <li>your name and mobile number, and whether you prefer a call or WhatsApp</li>
            <li>the concern you would like help with</li>
            <li>your preferred day and time, if you choose them</li>
            <li>your email address and message, if you add them</li>
          </ul>
          <p>
            Please do not send detailed medical records through the website. We will ask what we need at your consultation.
          </p>
          <p>
            To stop the forms being flooded with spam, we also note the IP address a form is sent from, for a short time,
            and limit how many enquiries one address can send in 15 minutes.
          </p>

          <h2>What we use it for</h2>
          <p>
            Only to reply to your enquiry: to call or message you, arrange a consultation and answer your questions. If you give
            your email address, we send you one email confirming what you asked for. We use your details because you agree to it
            with the tick box on the form. We do not sell them, and we will not send you marketing messages without asking you
            first.
          </p>

          <h2>Who can see it</h2>
          <p>
            Your enquiry is stored in the clinic’s database with our web hosting provider. Only authorised clinic staff can see it,
            in a password-protected area of the website, and a copy is emailed to the clinic team’s inbox so they can reply
            quickly. Emails pass through our email provider. We do not share your details with anyone else unless the law
            requires us to.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep an enquiry for as long as we need it to reply to you and keep a record of our contact with you, then delete it.
            You can ask us to delete it sooner. Spam-protection records of IP addresses are cleared automatically.
          </p>

          <h2>Analytics, cookies and the map</h2>
          <p>
            We use Google Tag Manager on public pages to measure how people use the site, including clicks on consultation
            links and successful enquiry submissions. The tags we use may set cookies. Our tracking events do not include
            the information you enter in the forms.
          </p>
          <p>
            The map on our <Link href="/contact">Contact page</Link> is
            provided by Google Maps. When it loads, Google may receive your IP address and set its own cookies, as described in{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google’s privacy policy</a>.
          </p>

          <h2>Your rights</h2>
          <p>
            Under India’s Digital Personal Data Protection Act, 2023, you can ask us what details we hold about you, ask us to
            correct or delete them, and withdraw your consent at any time. Withdrawing consent does not affect what we did before.
            To do any of this, write to <a href={emailContact.href}>{emailContact.display}</a> or call{" "}
            {phone.href ? <a href={phone.href}>{phone.display}</a> : phone.display}. If you are not satisfied with our reply, you
            can complain to the Data Protection Board of India.
          </p>
          <p>Our forms are meant for adults. If you are under 18, please ask a parent or guardian to contact us for you.</p>

          <h2>Changes to this policy</h2>
          <p>If we change how we use your details, we will update this page and the date at the top.</p>

          <h2>Contact</h2>
          <p>Virtue Aesthetic Clinic, {address}.</p>
        </section>
      </ClinicEditorial>
    </>
  );
}
