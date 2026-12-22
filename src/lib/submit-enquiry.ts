import { submitEnquiry } from "@/app/actions/enquiry";
import type { EnquiryField, EnquiryState, EnquiryValues } from "./enquiry";

const fields: EnquiryField[] = ["name", "mobile", "email", "concern", "date", "time", "message", "consent", "preference"];

/**
 * Client-side wrapper for the enquiry Server Action. If the request never reaches the server (offline, dropped
 * connection, server restart), it returns an error state with the typed values instead of throwing, so the
 * form stays on screen with a clear message rather than the page being replaced by an error screen.
 */
export async function submitEnquirySafely(prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  try {
    return await submitEnquiry(prev, formData);
  } catch {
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
}
