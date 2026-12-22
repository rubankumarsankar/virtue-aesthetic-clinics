"use client";

import Honeypot from "@/components/ui/Honeypot";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquirySafely } from "@/lib/submit-enquiry";
import { type EnquiryField, contactConcerns, initialEnquiryState, preferredTimes } from "@/lib/enquiry";
import Field from "@/components/ui/Field";
import { ArrowRight, CheckIcon } from "@/components/ui/Icons";

export default function EnquiryForm() {
  const [state, formAction, isPending] = useActionState(submitEnquirySafely, initialEnquiryState);

  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "error") return;
    const invalid = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    (invalid ?? form.current?.querySelector<HTMLElement>('[role="alert"]'))?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="enq-card enq-done panel" role="status">
        <span className="bk-tick">
          <CheckIcon size={34} />
        </span>
        <h3 style={{ fontSize: 32, fontWeight: 600 }}>Thank you, {state.name}</h3>
        <p style={{ fontSize: 16, lineHeight: 1.65, color: "#4A5F5C", maxWidth: 420 }}>
          Your enquiry has been received. The clinic team will call you on <strong>+91 {state.mobile}</strong> to arrange a suitable
          consultation time.
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const validation = (field: EnquiryField) => errors[field] ? {
    "aria-invalid": true,
    "aria-describedby": `contact-${field}-error`,
  } : {};
  const concern = values.concern ?? contactConcerns[0];

  return (
    <form ref={form} className="enq-card" action={formAction} noValidate>
      <input type="hidden" name="source" value="contact-page" />
      <Honeypot />
      {state.status === "error" && (
        <p className="form-alert" tabIndex={-1} role="alert">
          {state.message}
        </p>
      )}

      <div className="form-grid">
        <Field label="Full name *" error={errors.name} errorId="contact-name-error">
          <input name="name" {...validation("name")} autoComplete="name" required placeholder="Your name" defaultValue={values.name} />
        </Field>
        <Field label="Mobile number *" error={errors.mobile} errorId="contact-mobile-error">
          <span className="field-prefix">
            <span>+91</span>
            <input
              name="mobile" {...validation("mobile")}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              required
              placeholder="10-digit mobile"
              defaultValue={values.mobile}
            />
          </span>
        </Field>
        <Field label="Email (optional)" error={errors.email} errorId="contact-email-error" wide>
          <input name="email" {...validation("email")} type="email" autoComplete="email" maxLength={160} placeholder="you@example.com" defaultValue={values.email} />
        </Field>

        <fieldset className="field wide" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="form-legend" style={{ marginBottom: 10 }}>
            What would you like to discuss?
          </legend>
          <div className="chips">
            {contactConcerns.map((c) => (
              <label key={c} className="chip">
                <input className="sr" type="radio" name="concern" {...validation("concern")} value={c} defaultChecked={c === concern} />
                {c}
              </label>
            ))}
          </div>
          {errors.concern && <em id="contact-concern-error" className="field-error">{errors.concern}</em>}
        </fieldset>

        <Field label="Preferred date" error={errors.date} errorId="contact-date-error">
          <input name="date" {...validation("date")} type="date" defaultValue={values.date} />
        </Field>
        <Field label="Preferred time" error={errors.time} errorId="contact-time-error">
          <select name="time" {...validation("time")} defaultValue={values.time ?? "Any time"}>
            {preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Message (optional)" error={errors.message} errorId="contact-message-error" wide>
          <textarea name="message" {...validation("message")} rows={3} maxLength={1000} placeholder="Briefly tell us what you would like help with" defaultValue={values.message} />
        </Field>
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" {...validation("consent")} required defaultChecked={values.consent === "on"} />
        <span>
          I agree to be contacted by Virtue Aesthetic Clinic by phone, WhatsApp or email about my enquiry, and I have read{" "}
          the clinic&apos;s privacy practices.{errors.consent && <em id="contact-consent-error" className="field-error">{errors.consent}</em>}
        </span>
      </label>

      <div className="enq-foot">
        <button type="submit" className="btn b1" disabled={isPending}>
          {isPending ? "Sending…" : "Send Enquiry"}{" "}
          <span className="bi">
            <ArrowRight />
          </span>
        </button>
        <span style={{ fontSize: 13, color: "#566966" }}>Please do not share detailed medical records in this form.</span>
      </div>
    </form>
  );
}
