/** Shared enquiry schema + validation used by the contact form and the booking modal. */

export const contactConcerns = [
  "Skin",
  "Hair & Scalp",
  "Laser",
  "Skin Rejuvenation",
  "Body Contouring",
  "Not sure yet",
  "Other",
] as const;

export const bookingConcerns = [
  "Acne & Acne Scars",
  "Pigmentation",
  "Hair Fall & Thinning",
  "Skin Rejuvenation",
  "Laser Treatments",
  "Body Contouring",
  "Not sure yet",
  "Something else",
] as const;

export const preferredTimes = ["Any time", "Morning", "Afternoon", "Evening"] as const;

export type PreferredTime = (typeof preferredTimes)[number];

const allowedConcerns = new Set<string>([...contactConcerns, ...bookingConcerns]);

export type EnquiryField = "name" | "mobile" | "email" | "concern" | "date" | "time" | "message" | "consent" | "preference";

export type EnquiryValues = Partial<Record<EnquiryField, string>>;

export type Enquiry = {
  name: string;
  mobile: string;
  email?: string;
  concern: string;
  date?: string;
  time: PreferredTime;
  message?: string;
  /** How the visitor would like to be contacted (contact page only). */
  preference?: "Call" | "WhatsApp";
  source: "contact-page" | "booking-modal";
};

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; name: string; mobile: string }
  | { status: "error"; message: string; errors: Partial<Record<EnquiryField, string>>; values: EnquiryValues };

export const initialEnquiryState: EnquiryState = { status: "idle" };

const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

/** Accepts 10-digit Indian mobiles with optional +91 / 91 / 0 prefix and separators. */
export function normaliseIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

const DAY_MS = 86_400_000;
/** Today in India (the clinic's time zone) as YYYY-MM-DD. */
export const todayInIndia = (now = Date.now()) => new Date(now + 5.5 * 3_600_000).toISOString().slice(0, 10);
/** The last preferred date accepted, one year from `today` (YYYY-MM-DD). */
export const latestPreferredDate = (today: string) =>
  new Date(Date.parse(`${today}T00:00:00Z`) + 366 * DAY_MS).toISOString().slice(0, 10);

/**
 * A preferred date must be a real calendar day (no 31 February), from today in India up to one year ahead.
 * Returns an error message, or null when the date is fine.
 */
export function checkPreferredDate(value: string, now = Date.now()): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return "Please choose a valid date.";
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  if (back.getUTCFullYear() !== y || back.getUTCMonth() !== mo - 1 || back.getUTCDate() !== d) return "Please choose a valid date.";
  const today = todayInIndia(now);
  if (t < Date.parse(`${today}T00:00:00Z`)) return "Please choose today or a later date.";
  if (t > Date.parse(`${latestPreferredDate(today)}T00:00:00Z`)) return "Please choose a date within the next year.";
  return null;
}

export function parseEnquiry(
  formData: FormData,
): { ok: true; enquiry: Enquiry } | { ok: false; errors: Partial<Record<EnquiryField, string>>; values: EnquiryValues } {
  const values = {
    name: text(formData, "name"),
    mobile: text(formData, "mobile"),
    email: text(formData, "email"),
    concern: text(formData, "concern"),
    date: text(formData, "date"),
    time: text(formData, "time") || "Any time",
    message: text(formData, "message"),
    consent: text(formData, "consent"),
    preference: text(formData, "preference"),
  } satisfies EnquiryValues;

  const errors: Partial<Record<EnquiryField, string>> = {};

  if (values.name.length < 2 || values.name.length > 80) errors.name = "Please enter your full name.";

  const mobile = normaliseIndianMobile(values.mobile);
  if (!mobile) errors.mobile = "Please enter a valid 10-digit mobile number.";

  if (values.email && (values.email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))) errors.email = "Please enter a valid email address.";

  if (!allowedConcerns.has(values.concern)) errors.concern = "Please choose what you would like to discuss.";

  const dateError = values.date ? checkPreferredDate(values.date) : null;
  if (dateError) errors.date = dateError;

  const time = preferredTimes.find((choice) => choice === values.time);
  if (!time) errors.time = "Please choose a preferred time.";

  const booking = text(formData, "source") === "booking-modal";
  const limit = booking ? 1000 : 960;
  if (values.message.length > limit) errors.message = `Please keep your message under ${limit} characters.`;

  if (values.consent !== "on") errors.consent = "Please confirm that the clinic may contact you.";

  if (Object.keys(errors).length > 0 || !mobile || !time) {
    return { ok: false, errors, values };
  }

  return {
    ok: true,
    enquiry: {
      name: values.name,
      mobile,
      email: values.email || undefined,
      concern: values.concern,
      date: values.date || undefined,
      time,
      message: values.message || undefined,
      // Only recorded when the form asked for it.
      preference: values.preference === "Call" || values.preference === "WhatsApp" ? values.preference : undefined,
      source: booking ? "booking-modal" : "contact-page",
    },
  };
}
