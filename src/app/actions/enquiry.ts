"use server";

import { after } from "next/server";
import { parseEnquiry, type Enquiry, type EnquiryState } from "@/lib/enquiry";
import { insertEnquiry } from "@/lib/enquiries";
import { notifyEnquiry } from "@/lib/notifications";
import { clientIp, hit } from "@/lib/rate-limit";
import { HONEYPOT_FIELD } from "@/components/ui/Honeypot";

/** At most this many enquiries per visitor IP per window. */
const ENQUIRY_LIMIT = 5;
const ENQUIRY_WINDOW_MS = 15 * 60 * 1000;
/** Site-wide ceiling across all IPs: a backstop against a spam run from many addresses. */
const ENQUIRY_GLOBAL_LIMIT = 100;

/**
 * Saves a validated enquiry to MySQL (visible in /admin/bookings and /admin/enquiries), then, once the visitor
 * has their reply, emails the clinic team and the visitor as set in admin Settings.
 */
async function deliverEnquiry(enquiry: Enquiry): Promise<void> {
  const id = await insertEnquiry(enquiry);
  after(() => notifyEnquiry({ ...enquiry, id }));
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const parsed = parseEnquiry(formData);

  if (!parsed.ok) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: parsed.errors,
      values: parsed.values,
    };
  }

  // Spam trap filled in: pretend it worked so the bot learns nothing, but store nothing.
  const trap = formData.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", name: parsed.enquiry.name, mobile: parsed.enquiry.mobile };
  }

  const values = Object.fromEntries(
    ["name", "mobile", "email", "concern", "date", "time", "message", "preference", "consent"].map((key) => {
      const value = formData.get(key);
      return [key, typeof value === "string" ? value : ""];
    }),
  );

  if (!(await hit(`enquiry:${await clientIp()}`, ENQUIRY_LIMIT, ENQUIRY_WINDOW_MS)) || !(await hit("enquiry:all", ENQUIRY_GLOBAL_LIMIT, ENQUIRY_WINDOW_MS))) {
    return {
      status: "error",
      message: "We have already received several enquiries from you. Please call the clinic, or try again in a little while.",
      errors: {},
      values,
    };
  }

  try {
    await deliverEnquiry(parsed.enquiry);
  } catch (error) {
    console.error("[enquiry] delivery failed", error);
    return {
      status: "error",
      message: "Something went wrong sending your enquiry. Please try again or call the clinic.",
      errors: {},
      values,
    };
  }

  return { status: "success", name: parsed.enquiry.name, mobile: parsed.enquiry.mobile };
}
