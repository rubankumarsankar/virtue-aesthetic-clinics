"use server";

import { execute } from "@/lib/db";
import { settingsTag, type defaults } from "@/lib/settings";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createSession, destroySession, requireAdmin, verifyCredentials } from "@/lib/auth";
import { deleteEnquiry, enquiryStatuses, updateEnquiry } from "@/lib/enquiries";
import {
  SERVICES_TAG,
  createService,
  deleteService,
  serviceCategories,
  setServicePublished,
  slugExists,
  updateService,
  type ServiceInput,
} from "@/lib/services";
import { clientIp, hit, isLimited, reset } from "@/lib/rate-limit";
import { mailErrorReason, mailStatus } from "@/lib/mail";
import { parseAddressList, saveNotificationSettings, sendTestNotification, type NotificationSettings } from "@/lib/notifications";

const LOGIN_MAX_FAILURES = 8;
/** Failures allowed per account from all IPs together, so rotating IPs cannot brute-force one password. */
const ACCOUNT_MAX_FAILURES = 20;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

const text = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
};
const toId = (fd: FormData) => {
  const id = Number(text(fd, "id"));
  return Number.isInteger(id) && id > 0 ? id : null;
};

/* ---------------- Auth ---------------- */

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const username = text(fd, "username");
  const password = typeof fd.get("password") === "string" ? (fd.get("password") as string) : "";
  if (!username || !password) return { error: "Enter your username and password." };

  // Lock out an IP after 8 failures, and an account after 20 failures from any mix of IPs. The account limit is
  // higher so a stranger has to try hard to lock the owner out, while password guessing stays far too slow to work.
  const rlKey = `login:${await clientIp()}`;
  const accountKey = `login-account:${username.toLowerCase()}`;
  if ((await isLimited(rlKey, LOGIN_MAX_FAILURES)) || (await isLimited(accountKey, ACCOUNT_MAX_FAILURES))) {
    return { error: "Too many failed attempts. Please wait 15 minutes and try again." };
  }

  let email: string | null = null;
  try {
    email = await verifyCredentials(username, password);
  } catch (error) {
    console.error("[admin] login misconfigured:", error);
    return { error: "Admin login is not configured on the server. See .env.example." };
  }
  if (!email) {
    await hit(rlKey, LOGIN_MAX_FAILURES, LOGIN_WINDOW_MS);
    await hit(accountKey, ACCOUNT_MAX_FAILURES, LOGIN_WINDOW_MS);
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Incorrect email or password." };
  }

  await reset(rlKey);
  await reset(accountKey);
  await createSession(email);
  const next = text(fd, "next");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

/**
 * Runs a database write for a form action that has no result state. On failure the real error is logged and a
 * plain one is thrown, which the admin error page (src/app/admin/error.tsx) shows with a "Try again" button.
 */
async function dbWrite(what: string, write: () => Promise<unknown>): Promise<void> {
  try {
    await write();
  } catch (error) {
    console.error(`[admin] ${what} failed:`, error);
    throw new Error(`Could not ${what}. Check the database connection and try again.`);
  }
}

/* ---------------- Enquiries & bookings ---------------- */

export async function updateEnquiryAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = toId(fd);
  const requestedStatus = text(fd, "status");
  const status = enquiryStatuses.find((choice) => choice === requestedStatus);
  if (!id || !status) return;
  const notes = text(fd, "notes").slice(0, 2000);
  await dbWrite("update the enquiry", () => updateEnquiry(id, status, notes || null));
  refresh();
}

export async function deleteEnquiryAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = toId(fd);
  if (!id) return;
  await dbWrite("delete the enquiry", () => deleteEnquiry(id));
  refresh();
}

/* ---------------- Services ---------------- */

/** Fields of the service form, as typed. */
export type ServiceFormValues = Partial<Record<"title" | "slug" | "category" | "summary" | "link" | "imageUrl" | "imageAlt" | "sortOrder" | "isFeatured" | "isPublished", string>>;

export type ServiceFormState = {
  error?: string;
  errors?: Partial<Record<keyof ServiceInput, string>>;
  /** What was submitted, so the form can show it again after an error (React resets the form after an action). */
  values?: ServiceFormValues;
};

const serviceFields = ["title", "slug", "category", "summary", "link", "imageUrl", "imageAlt", "sortOrder", "isFeatured", "isPublished"] as const;
const formValues = (fd: FormData): ServiceFormValues =>
  Object.fromEntries(serviceFields.map((k) => [k, typeof fd.get(k) === "string" ? (fd.get(k) as string) : ""]));

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);

export async function saveServiceAction(_prev: ServiceFormState, fd: FormData): Promise<ServiceFormState> {
  await requireAdmin();
  const id = toId(fd);

  const input: ServiceInput = {
    title: text(fd, "title"),
    slug: slugify(text(fd, "slug") || text(fd, "title")),
    category: text(fd, "category"),
    summary: text(fd, "summary"),
    link: text(fd, "link"),
    imageUrl: text(fd, "imageUrl"),
    imageAlt: text(fd, "imageAlt"),
    sortOrder: Number(text(fd, "sortOrder") || 0),
    isFeatured: fd.get("isFeatured") === "on",
    isPublished: fd.get("isPublished") === "on",
  };

  const errors: ServiceFormState["errors"] = {};
  if (input.title.length < 2 || input.title.length > 160) errors.title = "Title must be 2–160 characters.";
  if (!input.slug) errors.slug = "Slug is required.";
  if (!(serviceCategories as readonly string[]).includes(input.category)) errors.category = "Choose a category.";
  if (input.summary.length < 10 || input.summary.length > 600) errors.summary = "Summary must be 10–600 characters.";
  if (input.link && !/^\/[\w\-/]*$/.test(input.link)) errors.link = "Use a site path like /treatments/skin/acne-treatment/";
  if (input.imageUrl && !/^\/[\w\-/.]+\.(png|jpe?g|webp|avif)$/i.test(input.imageUrl))
    errors.imageUrl = "Use an image path from /public, e.g. /images/features/categories/skin-dermatology-800x450.webp";
  if (input.imageUrl && !input.imageAlt) errors.imageAlt = "Describe the image for screen readers and SEO.";
  if (!Number.isInteger(input.sortOrder) || input.sortOrder < 0 || input.sortOrder > 100000) errors.sortOrder = "Use a whole number.";
  const values = formValues(fd);
  try {
    if (!errors.slug && (await slugExists(input.slug, id ?? undefined))) errors.slug = "Another service already uses this slug.";
    if (Object.keys(errors).length > 0) return { error: "Please fix the highlighted fields.", errors, values };
    if (id) await updateService(id, input);
    else await createService(input);
  } catch (error) {
    console.error("[admin] save service failed:", error);
    return { error: "Could not save the service. Check the database connection and try again.", values };
  }

  updateTag(SERVICES_TAG); // public site shows the change on next request
  redirect("/admin/services?saved=1");
}

export async function toggleServicePublishedAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = toId(fd);
  if (!id) return;
  await dbWrite("change the service status", () => setServicePublished(id, fd.get("publish") === "1"));
  updateTag(SERVICES_TAG);
  refresh();
}

export async function deleteServiceAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = toId(fd);
  if (!id) return;
  await dbWrite("delete the service", () => deleteService(id));
  updateTag(SERVICES_TAG);
  refresh();
}

type SettingsState = { values: typeof defaults; error?: string; saved?: boolean };

export async function saveSettings(_prev: SettingsState, fd: FormData): Promise<SettingsState> {
  await requireAdmin();
  const values = {
    email: text(fd, "email"), opens: text(fd, "opens"), closes: text(fd, "closes"),
    instagram: text(fd, "instagram"), facebook: text(fd, "facebook"), youtube: text(fd, "youtube"),
  };
  const { email, opens, closes, instagram, facebook, youtube } = values;
  if (email.length > 254 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+[.][a-z]{2,}$/i.test(email)) {
    return { values, error: "Enter a valid email address." };
  }
  const time = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
  if (!time.test(opens) || !time.test(closes) || opens >= closes) {
    return { values, error: "Choose opening and closing times with closing later on the same day." };
  }
  for (const key of ["instagram", "facebook", "youtube"] as const) {
    const value = values[key];
    if (!value) continue;
    const url = URL.parse(value);
    if (value.length > 512 || !url || url.protocol !== "https:" || url.username || url.password ||
        ![key + ".com", "www." + key + ".com"].includes(url.host) || url.pathname === "/") {
      return { values, error: "Enter an HTTPS profile URL on " + key + ".com or clear the field." };
    }
  }
  const fields = [email, opens, closes, instagram, facebook, youtube];
  try {
    await execute(
      "INSERT INTO clinic_settings (id, email, opens, closes, instagram, facebook, youtube) VALUES (1, ?, ?, ?, ?, ?, ?) " +
      "ON DUPLICATE KEY UPDATE email=?, opens=?, closes=?, instagram=?, facebook=?, youtube=?",
      [...fields, ...fields],
    );
  } catch {
    return { values, error: "Settings could not be saved. Check the database connection and try again." };
  }
  updateTag(settingsTag);
  return { values, saved: true };
}

/* ---------------- Email notifications ---------------- */

export type EmailSettingsState = { values: NotificationSettings; error?: string; notice?: string };

const TEST_EMAIL_LIMIT = 10;
const TEST_EMAIL_WINDOW_MS = 15 * 60 * 1000;

/** Saves who is emailed about enquiries. With intent=test it also sends a sample email to those addresses. */
export async function saveEmailSettings(prev: EmailSettingsState, fd: FormData): Promise<EmailSettingsState> {
  await requireAdmin();
  const lists = { to: parseAddressList(text(fd, "to")), cc: parseAddressList(text(fd, "cc")), bcc: parseAddressList(text(fd, "bcc")) };
  const flags = {
    notifyContact: fd.get("notifyContact") === "on",
    notifyBooking: fd.get("notifyBooking") === "on",
    confirmCustomer: fd.get("confirmCustomer") === "on",
  };
  const draft = (key: "to" | "cc" | "bcc") => (lists[key].ok ? lists[key].list : prev.values[key]);
  const values: NotificationSettings = { to: draft("to"), cc: draft("cc"), bcc: draft("bcc"), ...flags };

  for (const [key, label] of [["to", "Send to"], ["cc", "CC"], ["bcc", "BCC"]] as const) {
    const result = lists[key];
    if (!result.ok) return { values, error: `${label}: ${result.error}` };
  }
  const test = fd.get("intent") === "test";
  if ((flags.notifyContact || flags.notifyBooking || test) && values.to.length === 0) {
    return { values, error: "Add at least one address under Send to, or untick both forms." };
  }

  try {
    await saveNotificationSettings(values);
  } catch {
    return { values, error: "Email settings could not be saved. Check the database connection and try again." };
  }
  if (!test) return { values, notice: "Email settings saved." };

  if (!mailStatus().configured) {
    return { values, error: "Settings saved, but email sending is not set up yet: add the SMTP settings to the environment variables." };
  }
  if (!(await hit("mail-test", TEST_EMAIL_LIMIT, TEST_EMAIL_WINDOW_MS))) {
    return { values, error: "Settings saved. Too many test emails: please wait a few minutes before sending another." };
  }
  try {
    await sendTestNotification(values);
  } catch (error) {
    return { values, error: `Settings saved, but the test email failed. ${mailErrorReason(error)}` };
  }
  const all = [...values.to, ...values.cc, ...values.bcc].length;
  return { values, notice: `Saved. Test email sent to ${all === 1 ? "1 address" : `${all} addresses`}; check the inbox and spam folder.` };
}
