import "server-only";
import type { clinic as siteClinic } from "@/data/site";
import type { Enquiry } from "./enquiry";

/**
 * HTML emails for enquiries. Email apps ignore most modern CSS, so these are table layouts with inline styles,
 * web-safe fonts and the site's colours. Every email also has a plain-text version.
 */
type Clinic = typeof siteClinic;
export type EmailContent = { subject: string; html: string; text: string };
/** The clinic's details and the site's address (e.g. https://virtueaestheticclinics.com), for the header and footer. */
export type EmailBrand = { clinic: Clinic; siteUrl: string };

const ink = "#173532";
const teal = "#316863";
const gold = "#d9b98a";
const muted = "#4a5f5c";
const line = "#e3ecea";
const page = "#f4f8f7";
const serif = "Georgia, 'Times New Roman', serif";
const sans = "-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const esc = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

/** 9876543210 → +91 98765 43210 */
export const displayMobile = (mobile: string) => `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;

/** 2026-12-25 → Friday, 25 December 2026 */
const displayDay = (date: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

const receivedAt = (now: Date) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(now);

type Row = { label: string; html: string; text: string };
const row = (label: string, value: string, href?: string): Row => ({
  label,
  html: href ? `<a href="${esc(href)}" style="color:${ink};text-decoration:underline">${esc(value)}</a>` : esc(value),
  text: value,
});

function button(label: string, href: string, primary: boolean): string {
  return `<td style="padding:0 8px 8px 0"><a href="${esc(href)}" style="display:inline-block;padding:12px 20px;border-radius:999px;font:600 14px ${sans};text-decoration:none;${
    primary ? `background:${ink};color:#ffffff` : `background:#ffffff;color:${ink};border:1px solid ${line}`
  }">${esc(label)}</a></td>`;
}

function detailsTable(rows: Row[]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:8px 0 0">${rows
    .map(
      (r) => `<tr>
        <td style="padding:12px 16px 12px 0;border-top:1px solid ${line};width:132px;vertical-align:top;font:600 12px ${sans};letter-spacing:.06em;text-transform:uppercase;color:${muted}">${esc(r.label)}</td>
        <td style="padding:12px 0;border-top:1px solid ${line};vertical-align:top;font:400 15px/1.55 ${sans};color:${ink};white-space:pre-wrap">${r.html}</td>
      </tr>`,
    )
    .join("")}</table>`;
}

function layout({ preheader, kicker, heading, body, footer, brand }: { preheader: string; kicker: string; heading: string; body: string; footer: string; brand: EmailBrand }): string {
  const { clinic, siteUrl } = brand;
  const site = siteUrl.replace(/\/$/, "");
  const host = new URL(site).host;
  const link = `color:${teal};text-decoration:none`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(heading)}</title>
</head>
<body style="margin:0;padding:0;background:${page}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${page}">
  <tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
      <tr><td style="background:${ink};border-radius:24px 24px 0 0;padding:24px 32px">
        <a href="${esc(site)}" style="text-decoration:none"><img src="${esc(site)}/images/brand/logo-light.png" width="104" height="60" alt="${esc(clinic.name)}" style="display:block;border:0;outline:none;color:#ffffff;font:400 20px ${serif}"></a>
      </td></tr>
      <tr><td style="background:#ffffff;border-radius:0 0 24px 24px;border:1px solid ${line};border-top:0;padding:36px 32px">
        <div style="font:600 12px ${sans};letter-spacing:.14em;text-transform:uppercase;color:${teal}">${esc(kicker)}</div>
        <div style="width:36px;height:2px;background:${gold};margin:14px 0 18px;line-height:2px;font-size:0">&nbsp;</div>
        <h1 style="margin:0 0 12px;font:400 30px/1.2 ${serif};color:${ink}">${esc(heading)}</h1>
        ${body}
      </td></tr>
      <tr><td style="padding:24px 8px 0;font:400 13px/1.6 ${sans};color:${muted}">
        <strong style="color:${ink};font-weight:600">${esc(clinic.name)}</strong><br>
        ${esc(clinic.address)}<br>
        ${clinic.phone.href ? `<a href="${esc(clinic.phone.href)}" style="${link}">${esc(clinic.phone.display)}</a> · ` : ""}<a href="${esc(site)}" style="${link}">${esc(host)}</a>
      </td></tr>
      <tr><td style="padding:14px 8px 0;font:400 12px/1.6 ${sans};color:#7a8c89">${footer}</td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

const para = (html: string) => `<p style="margin:0 0 16px;font:400 15.5px/1.65 ${sans};color:${muted}">${html}</p>`;

/** What was asked for. The contact form doesn't ask for a day or time, so those rows appear only when given. */
function requestRows(e: Enquiry): Row[] {
  const booking = e.source === "booking-modal";
  return [
    row(booking ? "Treatment" : "Help with", e.concern),
    ...(booking || e.date ? [row("Preferred day", e.date ? displayDay(e.date) : "Flexible")] : []),
    ...(booking || e.time !== "Any time" ? [row("Preferred time", e.time)] : []),
  ];
}

/** To the clinic team: everything needed to call the visitor back, with one-tap call and WhatsApp buttons. */
export function clinicNotification(
  e: Enquiry & { id: number },
  { dashboardUrl, brand, test = false, now = new Date() }: { dashboardUrl: string; brand: EmailBrand; test?: boolean; now?: Date },
): EmailContent {
  const booking = e.source === "booking-modal";
  const kind = booking ? "appointment request" : "enquiry";
  const siteHost = new URL(brand.siteUrl).host;
  const mobile = displayMobile(e.mobile);
  const rows: Row[] = [
    row("Mobile", mobile, `tel:+91${e.mobile}`),
    ...(e.email ? [row("Email", e.email, `mailto:${e.email}`)] : []),
    ...requestRows(e),
    ...(e.preference ? [row("Contact by", e.preference === "WhatsApp" ? "WhatsApp" : "Phone call")] : []),
    ...(e.message ? [row("Message", e.message)] : []),
  ];
  const prefix = test ? "[Test] " : "";
  const subject = `${prefix}New ${kind}: ${e.name} · ${e.concern}`;
  const footer = `${test ? "This is a test email sent from the admin Settings page. " : ""}Sent by the ${
    booking ? "booking form" : "contact form"
  } on ${esc(siteHost)} · #${e.id} · ${esc(receivedAt(now))} IST${e.email ? " · Reply to this email to write to the visitor." : ""}`;

  const html = layout({
    preheader: `${mobile} · ${e.concern}`,
    kicker: `${prefix}New ${kind}`,
    heading: e.name,
    body: `${para(booking ? "Someone has asked for an appointment on the website. Please call them to confirm a time." : "Someone has sent an enquiry from the contact page.")}
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 12px"><tr>
        ${button(`Call ${mobile}`, `tel:+91${e.mobile}`, true)}
        ${button("WhatsApp", `https://wa.me/91${e.mobile}`, false)}
      </tr></table>
      ${detailsTable(rows)}
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 0"><tr>
        ${button("Open in the dashboard →", dashboardUrl, false)}
      </tr></table>`,
    footer,
    brand,
  });

  const text = [
    `${prefix}New ${kind} from the website`,
    "",
    e.name,
    ...rows.map((r) => `${r.label}: ${r.text}`),
    "",
    `WhatsApp: https://wa.me/91${e.mobile}`,
    `Dashboard: ${dashboardUrl}`,
    "",
    `#${e.id} · ${receivedAt(now)} IST · ${siteHost}`,
  ].join("\n");

  return { subject, html, text };
}

/** To the visitor, when they gave an email address: what was received, what happens next, how to reach the clinic. */
export function customerConfirmation(e: Enquiry, { brand, privacyUrl }: { brand: EmailBrand; privacyUrl: string }): EmailContent {
  const { clinic } = brand;
  const booking = e.source === "booking-modal";
  const mobile = displayMobile(e.mobile);
  const how =
    e.preference === "WhatsApp"
      ? `message you on WhatsApp at <strong style="color:${ink}">${esc(mobile)}</strong>`
      : `call you on <strong style="color:${ink}">${esc(mobile)}</strong>`;
  const subject = booking ? `We've received your appointment request · ${clinic.name}` : `We've received your enquiry · ${clinic.name}`;
  const next = booking
    ? `This is not yet a confirmed appointment. Our team will ${how} during clinic hours to agree a time that suits you.`
    : `Our team will ${how} during clinic hours.`;
  const visit = [
    row("Address", clinic.address, clinic.map.directionsUrl),
    row("Hours", clinic.hours),
    row("Phone", clinic.phone.display, clinic.phone.href),
  ];

  const html = layout({
    preheader: booking ? "Your request has reached the clinic. We will contact you to confirm a time." : "Your enquiry has reached the clinic.",
    kicker: booking ? "Appointment request received" : "Enquiry received",
    heading: `Thank you, ${e.name}`,
    body: `${para(`${booking ? "Your appointment request" : "Your enquiry"} has reached ${esc(clinic.name)}. ${next}`)}
      <div style="margin:24px 0 4px;font:600 12px ${sans};letter-spacing:.14em;text-transform:uppercase;color:${teal}">Your request</div>
      ${detailsTable(requestRows(e))}
      <div style="margin:28px 0 4px;font:600 12px ${sans};letter-spacing:.14em;text-transform:uppercase;color:${teal}">Visit us</div>
      ${detailsTable(visit)}
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 0"><tr>
        ${button("Get directions", clinic.map.directionsUrl, true)}
        ${clinic.phone.href ? button("Call the clinic", clinic.phone.href, false) : ""}
      </tr></table>
      <p style="margin:20px 0 0;font:400 13.5px/1.6 ${sans};color:${muted}">Need to change something? Reply to this email or call ${esc(clinic.phone.display)}. Please don't send medical records by email.</p>`,
    footer: `You're receiving this because you asked ${esc(clinic.name)} to contact you about ${
      booking ? "an appointment" : "an enquiry"
    }. We send one email per request. <a href="${esc(privacyUrl)}" style="color:#7a8c89">Privacy policy</a>`,
    brand,
  });

  const text = [
    `Thank you, ${e.name}`,
    "",
    `${booking ? "Your appointment request" : "Your enquiry"} has reached ${clinic.name}. ${next.replace(/<[^>]+>/g, "")}`,
    "",
    "Your request",
    ...requestRows(e).map((r) => `${r.label}: ${r.text}`),
    "",
    "Visit us",
    ...visit.map((r) => `${r.label}: ${r.text}`),
    `Directions: ${clinic.map.directionsUrl}`,
    "",
    `Need to change something? Reply to this email or call ${clinic.phone.display}. Please don't send medical records by email.`,
    "",
    `Privacy policy: ${privacyUrl}`,
  ].join("\n");

  return { subject, html, text };
}
