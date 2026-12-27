import { stripNotes } from "@/components/hub/Tbc";
import { bodyContouring } from "@/data/body-contouring";
import { bookingFaqs, enquiryPoints } from "@/data/contact";
import { DR_AKSHAYAA_APPROVED, DR_AKSHAYAA_PATH } from "@/data/doctor-akshayaa";
import { doubleChin } from "@/data/double-chin";
import { doctors } from "@/data/home";
import { findHubService, hrefForService, hubServiceEntries, hubs } from "@/data/hubs";
import { lipolysis } from "@/data/lipolysis";
import { findServiceDetail } from "@/data/service-details";
import type { ServiceDetail } from "@/data/service-details/types";
import { USING_DUMMY_CONTACTS } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";
import { publicClinic } from "@/lib/settings";

const standalone = [bodyContouring, lipolysis, doubleChin];
const link = (name: string, path: string) => `[${name}](${absoluteUrl(path)})`;
const faqs = (items: { q: string; a: string }[]) =>
  items.flatMap(({ q, a }) => [`### ${stripNotes(q)}`, stripNotes(a)]);

function treatment(name: string, detail: ServiceDetail) {
  return [
    `# ${name}`,
    stripNotes(detail.quick.text),
    ...detail.quick.points.map((point) => `- ${stripNotes(point)}`),
    `## ${detail.faqTitle}`,
    ...faqs(detail.faqs),
  ];
}

// Resolve only known public content. Never forward a path, cookies or form fields to a fetch.
async function summary(path: string) {
  if (path === "/contact") {
    const clinic = await publicClinic();
    return [
      `# Contact ${clinic.name}`,
      ...(!USING_DUMMY_CONTACTS ? [clinic.address, clinic.hours, clinic.phone.display, clinic.emailContact.display] : []),
      `[Directions](${clinic.map.directionsUrl})`,
      ...enquiryPoints,
      ...faqs(bookingFaqs),
    ];
  }
  if (path === "/privacy-policy") {
    return [
      "# Privacy Policy",
      "The clinic uses enquiry and booking details to reply, arrange consultations and answer questions. Please do not send detailed medical records through the website.",
      "Public pages use Google Tag Manager to measure site activity. Tags may set cookies.",
      "Contact the clinic to access, correct or delete your details or withdraw consent. See the full policy for retention, sharing and cookie information.",
    ];
  }
  if (path === "/about" || path === "/doctors") {
    return [
      path === "/about" ? "# About Virtue Aesthetic Clinic" : "# Our Doctors",
      "Virtue opened its skin and hair aesthetic clinic in Ambattur, Chennai, in March 2025.",
      ...doctors.flatMap((doctor) => [`## ${link(doctor.name, doctor.link)}`, doctor.role, doctor.text]),
    ];
  }
  const doctor = doctors.find((item) => item.link === path);
  if (doctor) return [`# ${doctor.name}`, doctor.role, doctor.text, link("Our Doctors", "/doctors")];

  if (path === "/treatments") {
    return [
      "# Treatments",
      ...hubs.flatMap((hub) => [`## ${link(hub.name, hub.path)}`, stripNotes(hub.hero.lead)]),
      ...standalone.map(({ name }) => `- ${link(name, hrefForService(name))}`),
    ];
  }
  const page = standalone.find(({ name }) => hrefForService(name) === path);
  if (page) return treatment(page.name, page);
  for (const hub of hubs) {
    if (path === hub.path) {
      return [
        `# ${hub.name}`,
        ...hub.intro.paragraphs.map(stripNotes),
        ...hubServiceEntries(hub)
          .filter(({ slug }) => !findServiceDetail(hub.path, slug)?.meta?.noindex)
          .map(({ service, slug }) => `- ${link(service.title, hub.path + "/" + slug)}`),
        ...faqs(hub.faqs),
      ];
    }
    if (!path.startsWith(hub.path + "/")) continue;
    const slug = path.slice(hub.path.length + 1);
    const service = findHubService(hub, slug);
    if (!service) return;
    const detail = findServiceDetail(hub.path, slug);
    return detail ? treatment(service.title, detail) : [`# ${service.title}`, stripNotes(service.text)];
  }
}

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const lines = await summary(path);
  if (!lines) return new Response("Page not found", { status: 404 });

  const slash = path.lastIndexOf("/");
  const noindex = (path === DR_AKSHAYAA_PATH && !DR_AKSHAYAA_APPROVED) ||
    findServiceDetail(path.slice(0, slash), path.slice(slash + 1))?.meta?.noindex;
  lines.push(link("Full page", path));
  if (path !== "/contact") lines.push(link("Contact the clinic", "/contact"));
  return new Response(lines.join("\n\n") + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      ...(noindex && { "X-Robots-Tag": "noindex, follow" }),
      "Link": `<${absoluteUrl(path)}>; rel="canonical"`,
    },
  });
}
