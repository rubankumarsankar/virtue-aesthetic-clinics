import "server-only";
import type { RowDataPacket } from "mysql2";
import { clinicNotification, customerConfirmation } from "./email-templates";
import type { Enquiry } from "./enquiry";
import { execute, query } from "./db";
import { mailErrorReason, mailStatus, sendMail } from "./mail";
import { absoluteUrl, siteConfig } from "./seo";
import { publicClinic, readSettings } from "./settings";

/** Who is emailed about website enquiries. Edited in admin Settings; the SMTP login stays in the environment. */
export type NotificationSettings = {
  to: string[];
  cc: string[];
  bcc: string[];
  notifyContact: boolean;
  notifyBooking: boolean;
  confirmCustomer: boolean;
};

export const MAX_ADDRESSES = 10;
const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9.-]+[.][a-z]{2,}$/i;

/** Splits "a@x.com, b@y.com; c@z.com" into addresses. Returns an error message for a bad or excess address. */
export function parseAddressList(value: string): { ok: true; list: string[] } | { ok: false; error: string } {
  const list = [...new Set(value.split(/[\s,;]+/).map((a) => a.trim().toLowerCase()).filter(Boolean))];
  const bad = list.find((a) => a.length > 254 || !EMAIL.test(a));
  if (bad) return { ok: false, error: `"${bad}" is not a valid email address.` };
  if (list.length > MAX_ADDRESSES) return { ok: false, error: `Use at most ${MAX_ADDRESSES} addresses in each field.` };
  return { ok: true, list };
}

const splitList = (value: string) => (value ? value.split(",").filter(Boolean) : []);

type SettingsRow = RowDataPacket & {
  to_addresses: string;
  cc_addresses: string;
  bcc_addresses: string;
  notify_contact: number;
  notify_booking: number;
  confirm_customer: number;
};

/** The saved settings; before the first save, notifications go to the clinic's public email address. */
export async function readNotificationSettings(): Promise<NotificationSettings> {
  const [row] = await query<SettingsRow>(
    "SELECT to_addresses, cc_addresses, bcc_addresses, notify_contact, notify_booking, confirm_customer FROM notification_settings WHERE id = 1",
  );
  if (!row) {
    const { email } = await readSettings();
    return { to: [email], cc: [], bcc: [], notifyContact: true, notifyBooking: true, confirmCustomer: true };
  }
  return {
    to: splitList(row.to_addresses),
    cc: splitList(row.cc_addresses),
    bcc: splitList(row.bcc_addresses),
    notifyContact: row.notify_contact === 1,
    notifyBooking: row.notify_booking === 1,
    confirmCustomer: row.confirm_customer === 1,
  };
}

export async function saveNotificationSettings(s: NotificationSettings): Promise<void> {
  const fields = [s.to.join(","), s.cc.join(","), s.bcc.join(","), Number(s.notifyContact), Number(s.notifyBooking), Number(s.confirmCustomer)];
  await execute(
    "INSERT INTO notification_settings (id, to_addresses, cc_addresses, bcc_addresses, notify_contact, notify_booking, confirm_customer) " +
      "VALUES (1, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE to_addresses = ?, cc_addresses = ?, bcc_addresses = ?, " +
      "notify_contact = ?, notify_booking = ?, confirm_customer = ?",
    [...fields, ...fields],
  );
}

const dashboardPath = (source: Enquiry["source"]) => (source === "booking-modal" ? "/admin/bookings" : "/admin/enquiries");

/**
 * Emails the clinic team and, when they gave an address, the visitor. Runs after the visitor has seen
 * "Thank you" (see `after()` in the enquiry action), so a slow or failing mail server never affects the form.
 * The enquiry is already saved in the dashboard; failures are logged without any of the visitor's details.
 */
export async function notifyEnquiry(enquiry: Enquiry & { id: number }): Promise<void> {
  if (!mailStatus().configured) return;
  let settings: NotificationSettings;
  try {
    settings = await readNotificationSettings();
  } catch {
    console.error(`[mail] enquiry #${enquiry.id}: could not read the notification settings`);
    return;
  }

  const wantsClinic = enquiry.source === "booking-modal" ? settings.notifyBooking : settings.notifyContact;
  if (wantsClinic && settings.to.length > 0) {
    try {
      await sendMail({
        to: settings.to,
        cc: settings.cc,
        bcc: settings.bcc,
        replyTo: enquiry.email,
        ...clinicNotification(enquiry, { dashboardUrl: absoluteUrl(dashboardPath(enquiry.source)), brand: { clinic: await publicClinic(), siteUrl: siteConfig.url } }),
      });
    } catch (error) {
      console.error(`[mail] enquiry #${enquiry.id}: clinic email failed: ${mailErrorReason(error)}`);
    }
  }

  if (settings.confirmCustomer && enquiry.email) {
    try {
      const clinic = await publicClinic();
      await sendMail({
        to: [enquiry.email],
        replyTo: clinic.emailContact.display,
        ...customerConfirmation(enquiry, { brand: { clinic, siteUrl: siteConfig.url }, privacyUrl: absoluteUrl("/privacy-policy") }),
      });
    } catch (error) {
      console.error(`[mail] enquiry #${enquiry.id}: customer confirmation failed: ${mailErrorReason(error)}`);
    }
  }
}

/** Sends a sample appointment request to the given recipients, so the admin can check delivery. Throws on failure. */
export async function sendTestNotification(settings: Pick<NotificationSettings, "to" | "cc" | "bcc">): Promise<void> {
  const sample: Enquiry & { id: number } = {
    id: 0,
    source: "booking-modal",
    name: "Sample Patient",
    mobile: "9876543210",
    email: undefined,
    concern: "Hair PRP",
    date: undefined,
    time: "Any time",
    message: "This is a sample request to check that notification emails arrive.",
  };
  await sendMail({
    to: settings.to,
    cc: settings.cc,
    bcc: settings.bcc,
    ...clinicNotification(sample, { dashboardUrl: absoluteUrl("/admin/settings"), brand: { clinic: await publicClinic(), siteUrl: siteConfig.url }, test: true }),
  });
}
