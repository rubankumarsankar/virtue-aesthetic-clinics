import { submitEnquiry } from "@/app/actions/enquiry";
import type { EnquiryField, EnquiryState, EnquiryValues } from "./enquiry";

const fields: EnquiryField[] = ["name", "mobile", "email", "concern", "date", "time", "message", "consent", "preference"];

/**
 * The state to show when an enquiry never reached the server (offline, dropped connection, server restart):
 * an error message plus the typed values, so the form stays filled in and the visitor can press send again.
 */
export function unreachableState(formData: FormData): EnquiryState {
  const values: EnquiryValues = Object.fromEntries(
    fields.map((k) => {
      const v = formData.get(k);
      return [k, typeof v === "string" ? v : ""];
    }),
  );
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;
  return {
    status: "error",
    message: offline
      ? "You seem to be offline. Your details are still here: check your connection and press send again."
      : "We could not reach the clinic just now. Your details are still here: please try again, or call the clinic.",
    errors: {},
    values,
  };
}

/**
 * Client-side wrapper for the enquiry Server Action, for forms that only exist once JavaScript runs (the booking
 * modal). A failed request returns {@link unreachableState} instead of throwing, so the form stays on screen
 * rather than the page being replaced by an error screen.
 */
export async function submitEnquirySafely(prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  try {
    return await submitEnquiry(prev, formData);
  } catch {
    return unreachableState(formData);
  }
}
