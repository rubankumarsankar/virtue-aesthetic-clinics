"use client";

import { useActionState, useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { catchError, type ErrorInfo } from "next/error";
import Honeypot from "@/components/ui/Honeypot";
import { submitEnquiry } from "@/app/actions/enquiry";
import { unreachableState } from "@/lib/submit-enquiry";
import {
  type EnquiryField,
  type EnquiryState,
  contactConcerns,
  initialEnquiryState,
  latestPreferredDate,
  preferredTimes,
  todayInIndia,
} from "@/lib/enquiry";
import { Chip, Consent, Field, FieldError, FormAlert, PhoneInput, SelectInput, TextArea, TextInput, cx, formGrid, successTick } from "@/components/ui/form";
import { ArrowRight, CheckIcon } from "@/components/ui/Icons";

const card = "flex min-w-0 flex-col gap-[22px] rounded-[32px] border border-line bg-[#f7faf9] p-10 max-[960px]:px-[22px] max-[960px]:py-7";

const noSubscription = () => () => {};
/** Today in India, read in the browser only: the page is prerendered, so a server date would go stale. */
const useToday = () => useSyncExternalStore(noSubscription, () => todayInIndia(), () => undefined);

/**
 * Catches a send that never reached the server (offline, dropped connection, server restart). The form calls the
 * Server Action directly, so a failed request throws here instead of returning a state.
 */
const SendFailure = catchError(function SendFailure({ onFailure }: { onFailure: (error: unknown) => void }, { error, reset }: ErrorInfo) {
  useEffect(() => {
    onFailure(error);
    reset();
  }, [error, onFailure, reset]);
  return null;
});

/**
 * The contact page enquiry form. It passes the Server Action straight to the form, so the page HTML is a real
 * POST form: it sends before JavaScript has loaded, or without it, and the visitor's details never go in the URL.
 * If a send fails on the way, the form is rebuilt with what they typed and a message to try again.
 */
export default function EnquiryForm() {
  const sent = useRef<FormData | null>(null);
  const [attempt, setAttempt] = useState<{ key: number; initial: EnquiryState }>({ key: 0, initial: initialEnquiryState });
  const [fatal, setFatal] = useState<{ error: unknown } | null>(null);
  if (fatal) throw fatal.error;

  const onSend = useCallback((formData: FormData | null) => {
    sent.current = formData;
  }, []);
  const onFailure = useCallback((error: unknown) => {
    const formData = sent.current;
    sent.current = null;
    // Nothing was being sent: an unrelated error, so pass it up to the page's error screen.
    if (!formData) return setFatal({ error });
    setAttempt((a) => ({ key: a.key + 1, initial: unreachableState(formData) }));
  }, []);

  return (
    <SendFailure onFailure={onFailure}>
      <EnquiryFormBody key={attempt.key} initialState={attempt.initial} onSend={onSend} />
    </SendFailure>
  );
}

function EnquiryFormBody({ initialState, onSend }: { initialState: EnquiryState; onSend: (formData: FormData | null) => void }) {
  const [state, formAction, isPending] = useActionState(submitEnquiry, initialState);
  const today = useToday();

  // A send that came back, with any result, is no longer in flight.
  useEffect(() => onSend(null), [state, onSend]);

  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "error") return;
    const invalid = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    (invalid ?? form.current?.querySelector<HTMLElement>('[role="alert"]'))?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className={cx(card, "panel min-h-[360px] items-start justify-center")} role="status">
        <span className={successTick}>
          <CheckIcon size={34} />
        </span>
        <h3 className="text-[32px] font-semibold">Thank you, {state.name}</h3>
        <p className="max-w-[420px] text-[16px] leading-[1.65] text-muted">
          Your enquiry has been received. The clinic team will contact you on <strong>+91 {state.mobile}</strong> to arrange a suitable
          consultation time.
        </p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const validation = (field: EnquiryField) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `contact-${field}-error` } : {};

  return (
    <form
      ref={form}
      className={card}
      action={formAction}
      onSubmit={(event: FormEvent<HTMLFormElement>) => onSend(new FormData(event.currentTarget))}
      noValidate
    >
      <input type="hidden" name="source" value="contact-page" />
      <Honeypot />
      {state.status === "error" && (
        <FormAlert tabIndex={-1} role="alert">
          {state.message}
        </FormAlert>
      )}

      <div className={formGrid("lg")}>
        <Field size="lg" label="Full name *" error={errors.name} errorId="contact-name-error">
          <TextInput size="lg" name="name" {...validation("name")} autoComplete="name" required defaultValue={values.name} />
        </Field>
        <Field size="lg" label="Mobile number *" error={errors.mobile} errorId="contact-mobile-error">
          <PhoneInput
            size="lg"
            name="mobile"
            {...validation("mobile")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            defaultValue={values.mobile}
          />
        </Field>
        <Field size="lg" label="Email (optional, for a confirmation)" error={errors.email} errorId="contact-email-error" wide>
          <TextInput
            size="lg"
            name="email"
            {...validation("email")}
            type="email"
            autoComplete="email"
            maxLength={160}
            placeholder="you@example.com"
            defaultValue={values.email}
          />
        </Field>
        <fieldset className="col-span-full m-0 flex min-w-0 flex-col gap-2 border-0 p-0 leading-[1.45]">
          <legend className="mb-2.5 text-[13px] font-semibold text-ink">Preferred contact *</legend>
          <div className="flex flex-wrap gap-2">
            {(["Call", "WhatsApp"] as const).map((option) => (
              <Chip key={option} size="lg" name="preference" value={option} required defaultChecked={(values.preference ?? "Call") === option}>
                {option}
              </Chip>
            ))}
          </div>
        </fieldset>
        <Field size="lg" label="I’d like help with *" error={errors.concern} errorId="contact-concern-error" wide>
          <SelectInput size="lg" name="concern" required defaultValue={values.concern ?? ""} {...validation("concern")}>
            <option value="">Choose one</option>
            {contactConcerns.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </SelectInput>
        </Field>
        <Field size="lg" label="Preferred day" error={errors.date} errorId="contact-date-error">
          <TextInput
            size="lg"
            name="date"
            {...validation("date")}
            type="date"
            min={today}
            max={today && latestPreferredDate(today)}
            defaultValue={values.date}
          />
        </Field>
        <Field size="lg" label="Preferred time" error={errors.time} errorId="contact-time-error">
          <SelectInput size="lg" name="time" {...validation("time")} defaultValue={values.time ?? "Any time"}>
            {preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </SelectInput>
        </Field>
        <Field size="lg" label="Message (optional)" error={errors.message} errorId="contact-message-error" wide>
          <TextArea
            size="lg"
            name="message"
            {...validation("message")}
            rows={3}
            maxLength={960}
            placeholder="Briefly describe your concern (optional)"
            defaultValue={values.message}
          />
        </Field>
      </div>

      <Consent size="lg" name="consent" {...validation("consent")} required defaultChecked={values.consent === "on"}>
        <span>
          I agree to Virtue Aesthetic Clinic storing my details and contacting me about my enquiry.{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener">Privacy policy</a>
          {errors.consent && <FieldError id="contact-consent-error">{errors.consent}</FieldError>}
        </span>
      </Consent>

      <div className="flex flex-col items-start gap-5">
        <button type="submit" className="btn b1" disabled={isPending}>
          {isPending ? "Sending…" : "Send Enquiry"}{" "}
          <span className="bi">
            <ArrowRight />
          </span>
        </button>
        <span className="text-[13px] text-[#566966]">Please do not share detailed medical records in this form.</span>
      </div>
    </form>
  );
}
