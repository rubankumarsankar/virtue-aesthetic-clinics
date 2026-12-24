"use client";

import Honeypot from "@/components/ui/Honeypot";
import Image from "next/image";
import { useActionState, useEffect, useRef, useState, type ComponentType } from "react";
import { submitEnquirySafely } from "@/lib/submit-enquiry";
import { track } from "@/lib/track";
import { bookingConcerns, initialEnquiryState, preferredTimes, type PreferredTime } from "@/lib/enquiry";
import { clinic } from "@/data/site";
import { Consent, Field, FieldError, FormAlert, PhoneInput, TextArea, TextInput, cx, formGrid, successTick } from "@/components/ui/form";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  DotsIcon,
  DropIcon,
  FigureIcon,
  MoonIcon,
  QuestionIcon,
  SparkleIcon,
  SunIcon,
  SunriseIcon,
  WavesIcon,
} from "@/components/ui/Icons";

type IconComponent = ComponentType<{ size?: number }>;

const concernIcons: Record<(typeof bookingConcerns)[number], IconComponent> = {
  "Acne & Acne Scars": DropIcon,
  Pigmentation: SunIcon,
  "Hair Fall & Thinning": WavesIcon,
  "Skin Rejuvenation": SparkleIcon,
  "Laser Treatments": ArrowUpRight,
  "Body Contouring": FigureIcon,
  "Not sure yet": QuestionIcon,
  "Something else": DotsIcon,
};

const timeOptions: Record<PreferredTime, { icon: IconComponent; hint: string }> = {
  "Any time": { icon: ClockIcon, hint: "I'm flexible" },
  Morning: { icon: SunriseIcon, hint: "Before noon" },
  Afternoon: { icon: SunIcon, hint: "Early to late afternoon" },
  Evening: { icon: MoonIcon, hint: "Later in the day" },
};

const stepLabels = ["Your concern", "Preferred time", "Your details"] as const;

/* ---- Tailwind class sets ---- */
const dialogClass = cx(
  "m-auto h-[min(720px,calc(100dvh-32px))] max-h-none w-[min(1080px,calc(100%-32px))] max-w-none overflow-hidden rounded-[32px] border-0 bg-white p-0 text-ink shadow-[0_40px_100px_-30px_rgba(10,30,28,.55)]",
  "max-[900px]:h-[calc(100dvh-16px)] max-[900px]:w-[calc(100%-16px)] max-[900px]:rounded-3xl",
  // enter/exit: fade + rise, with @starting-style for the opening frame
  "translate-y-6 scale-[.97] opacity-0 open:translate-y-0 open:scale-100 open:opacity-100 starting:open:translate-y-6 starting:open:scale-[.97] starting:open:opacity-0",
  "[transition:opacity_.35s_cubic-bezier(.2,.8,.2,1),translate_.5s_cubic-bezier(.2,.8,.2,1),scale_.5s_cubic-bezier(.2,.8,.2,1),overlay_.35s_allow-discrete,display_.35s_allow-discrete]",
  "backdrop:bg-[rgba(23,53,50,0)] backdrop:[backdrop-filter:blur(0)] backdrop:[transition:all_.35s,overlay_.35s_allow-discrete,display_.35s_allow-discrete]",
  "open:backdrop:bg-[rgba(23,53,50,.45)] open:backdrop:[backdrop-filter:blur(8px)] starting:open:backdrop:bg-[rgba(23,53,50,0)] starting:open:backdrop:[backdrop-filter:blur(0)]",
);
const pad40 = "px-10 max-[900px]:px-[22px]";
const bodyClass = cx("panel flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pt-[30px] pb-6", pad40);
const titleClass = "text-[30px] leading-[1.1] font-semibold max-[560px]:text-[26px]";
const subClass = "mb-2 text-[15px] leading-[1.6] text-muted";
const labelClass = "mt-1 text-[13px] font-semibold";
const optGrid = "grid grid-cols-2 gap-3 max-[560px]:grid-cols-1";
const optClass = cx(
  "group/opt relative flex min-h-[66px] cursor-pointer items-center gap-3.5 rounded-[18px] border border-line px-[18px] py-3 text-[15px] font-medium select-none transition-all duration-300 ease-out-soft",
  "hover:-translate-y-0.5 hover:border-[#B9D3CD] hover:shadow-[0_12px_24px_-18px_rgba(23,53,50,.5)]",
  "has-[:checked]:border-ink has-[:checked]:bg-[#F6FAF9] has-[:checked]:shadow-[inset_0_0_0_1px_var(--ink)] has-[:checked]:hover:border-ink has-[:checked]:hover:shadow-[inset_0_0_0_1px_var(--ink)]",
  "has-[:focus-visible]:shadow-[0_0_0_4px_rgba(49,104,99,.2)]!",
);
const icoClass = "grid size-[38px] flex-none place-items-center rounded-xl bg-mint transition-all duration-300 group-has-[:checked]/opt:bg-ink group-has-[:checked]/opt:text-gold";
const dayClass = (flexible = false) =>
  cx(
    "flex min-h-[82px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border border-line select-none transition-all duration-300 ease-out-soft",
    "hover:-translate-y-0.5 hover:border-[#B9D3CD] has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:shadow-[0_0_0_4px_rgba(49,104,99,.2)]",
    "[&_small]:text-[12px] [&_small]:tracking-[.06em] [&_small]:text-[#5F7471] [&_small]:uppercase has-[:checked]:[&_small]:text-gold",
    "[&_b]:font-display [&_b]:font-semibold [&_b]:tracking-[-.02em]",
    flexible ? "[&_b]:text-[14px]" : "[&_b]:text-[22px]",
  );

type Day = { value: string; weekday: string; day: string; month: string };

const pad = (n: number) => String(n).padStart(2, "0");

function upcomingDays(count: number): Day[] {
  const start = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i + 1);
    return {
      value: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      weekday: d.toLocaleDateString("en-IN", { weekday: "short" }),
      day: String(d.getDate()),
      month: d.toLocaleDateString("en-IN", { month: "short" }),
    };
  });
}

type BookingModalProps = {
  open: boolean;
  session: number;
  onClose: () => void;
};

export default function BookingModal({ open, session, onClose }: BookingModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      data-booking=""
      className={dialogClass}
      aria-labelledby="bk-title"
      onClose={onClose}
      onClick={(e) => {
        // Clicks on the ::backdrop target the dialog element itself.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {session > 0 && <BookingFlow key={session} onClose={onClose} />}
    </dialog>
  );
}

function BookingFlow({ onClose }: { onClose: () => void }) {
  const [state, formAction, isPending] = useActionState(submitEnquirySafely, initialEnquiryState);
  const [step, setStep] = useState(0);
  const [concern, setConcern] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState<PreferredTime | "">("");
  const [days] = useState(() => upcomingDays(6));

  const done = state.status === "success";
  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const canContinue = step === 0 ? concern !== "" : step === 1 ? date !== "" && time !== "" : true;
  const isDetailsStep = step === stepLabels.length - 1;
  const progress = done ? 100 : ((step + 1) / stepLabels.length) * 100;

  useEffect(() => {
    if (done) track("generate_lead", { source: "booking-modal" });
  }, [done]);

  return (
    <div className="grid h-full grid-cols-[360px_minmax(0,1fr)] max-[900px]:grid-cols-[minmax(0,1fr)]">
      <BookingSidebar step={done ? stepLabels.length : step} />

      <form
        className="flex min-h-0 min-w-0 flex-col"
        action={formAction}
        noValidate
        onSubmit={(event) => {
          if (!isDetailsStep || done || isPending) event.preventDefault();
        }}
      >
        <input type="hidden" name="source" value="booking-modal" />
        <Honeypot />
        <input type="hidden" name="concern" value={concern} />
        <input type="hidden" name="date" value={date === "flexible" ? "" : date} />
        <input type="hidden" name="time" value={time} />

        <div className={cx("flex items-center justify-between pt-7", pad40)}>
          <span className="text-[13px] font-semibold tracking-[.14em] text-teal uppercase">{done ? "All done" : `Step ${step + 1} of ${stepLabels.length}`}</span>
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-mint text-ink transition-all duration-[350ms] ease-out-soft hover:rotate-90 hover:bg-line" aria-label="Close booking" onClick={onClose}>
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="mx-10 mt-[18px] h-[3px] overflow-hidden rounded-[3px] bg-mint max-[900px]:mx-[22px]" aria-hidden="true">
          <i className="block h-full rounded-[3px] bg-[linear-gradient(90deg,var(--teal),var(--gold))] transition-[width] duration-700 ease-out-soft" style={{ width: `${progress}%` }} />
        </div>

        {done ? (
          <div className={cx(bodyClass, "items-start justify-center")}>
            <span className={successTick}>
              <CheckIcon size={34} />
            </span>
            <h2 id="bk-title" className={titleClass}>
              Request received
            </h2>
            <p className={cx(subClass, "max-w-[440px]")}>
              Thank you, {state.name}. The clinic team will call you on <strong>+91 {state.mobile}</strong> to confirm a consultation
              time that suits you.
            </p>
            <button type="button" className="btn b1 mt-2" onClick={onClose}>
              Done{" "}
              <span className="bi">
                <ArrowRight />
              </span>
            </button>
          </div>
        ) : (
          <>
            {/* key replays the slide-in animation between steps */}
            {!isDetailsStep && (
              <div className={bodyClass} key={step}>
                {step === 0 && (
                  <>
                    <h2 id="bk-title" className={titleClass}>
                      What would you like help with?
                    </h2>
                    <p className={subClass}>Choose the area closest to your concern. Not sure? That is fine — pick “Not sure yet”.</p>
                    <div className={optGrid} role="radiogroup" aria-label="Concern">
                      {bookingConcerns.map((label) => {
                        const Icon = concernIcons[label];
                        return (
                          <label key={label} className={optClass}>
                            <input
                              className="sr-only"
                              type="radio"
                              name="ui-concern"
                              value={label}
                              checked={concern === label}
                              onChange={() => setConcern(label)}
                            />
                            <span className={icoClass}>
                              <Icon size={16} />
                            </span>
                            {label}
                          </label>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2 id="bk-title" className={titleClass}>
                      When suits you?
                    </h2>
                    <p className={subClass}>Pick a preferred day and time. The clinic will call to confirm the exact slot.</p>
                    <span className={labelClass}>Preferred day</span>
                    <div className="mb-1.5 grid grid-cols-7 gap-2 max-[900px]:grid-cols-4" role="radiogroup" aria-label="Preferred day">
                      {days.map((d) => (
                        <label key={d.value} className={dayClass()}>
                          <input className="sr-only" type="radio" name="ui-date" checked={date === d.value} onChange={() => setDate(d.value)} />
                          <small>{d.weekday}</small>
                          <b>{d.day}</b>
                          <small>{d.month}</small>
                        </label>
                      ))}
                      <label className={dayClass(true)}>
                        <input className="sr-only" type="radio" name="ui-date" checked={date === "flexible"} onChange={() => setDate("flexible")} />
                        <b>Flexible</b>
                        <small>Any day</small>
                      </label>
                    </div>
                    <span className={labelClass}>Preferred time</span>
                    <div className={optGrid} role="radiogroup" aria-label="Preferred time">
                      {preferredTimes.map((t) => {
                        const { icon: Icon, hint } = timeOptions[t];
                        return (
                          <label key={t} className={optClass}>
                            <input className="sr-only" type="radio" name="ui-time" checked={time === t} onChange={() => setTime(t)} />
                            <span className={icoClass}>
                              <Icon size={16} />
                            </span>
                            <span className="flex flex-col gap-0.5 [&_small]:text-[12.5px] [&_small]:font-normal [&_small]:text-[#5F7471]">
                              {t}
                              <small>{hint}</small>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Keep drafts mounted when visitors go back to change their time. */}
            <div className={isDetailsStep ? bodyClass : "hidden"}>
              <h2 id={isDetailsStep ? "bk-title" : undefined} className={titleClass}>
                Your details
              </h2>
              <p className={subClass}>So the clinic team can call you back to confirm your consultation.</p>
              {state.status === "error" && (
                <FormAlert role="alert">{state.message}</FormAlert>
              )}
              <div className={formGrid()}>
                <Field label="Full name *" error={errors.name}>
                  <TextInput name="name" autoComplete="name" required placeholder="Your name" defaultValue={values.name} />
                </Field>
                <Field label="Mobile number *" error={errors.mobile}>
                  <PhoneInput
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    placeholder="10-digit mobile"
                    defaultValue={values.mobile}
                  />
                </Field>
                <Field label="Email (optional)" error={errors.email} wide>
                  <TextInput name="email" type="email" autoComplete="email" maxLength={160} placeholder="you@example.com" defaultValue={values.email} />
                </Field>
                <Field label="Anything you'd like the clinic to know? (optional)" error={errors.message} wide>
                  <TextArea name="message" rows={2} maxLength={1000} placeholder="Briefly describe your concern" defaultValue={values.message} />
                </Field>
              </div>
              <Consent name="consent" required defaultChecked={values.consent === "on"}>
                <span>
                  I agree to Virtue Aesthetic Clinic storing my details and contacting me about my enquiry.{" "}
                  <a href="/privacy-policy" target="_blank" rel="noopener">Privacy policy</a>
                  {errors.consent && <FieldError>{errors.consent}</FieldError>}
                </span>
              </Consent>
            </div>

            <div className={cx("flex items-center justify-between gap-4 border-t border-mint py-5", pad40)}>
              {step > 0 ? (
                <button type="button" className="inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent px-1 py-2.5 font-body text-[14px] font-semibold text-ink transition-[gap] duration-300 hover:gap-3" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <span className="text-[13px] text-[#5F7471]">Takes under a minute</span>
              )}
              {!isDetailsStep ? (
                <button
                  key="continue"
                  type="button"
                  className="btn b1 bk-next"
                  disabled={!canContinue}
                  onClick={(event) => {
                    event.preventDefault();
                    setStep(step + 1);
                  }}
                >
                  Continue{" "}
                  <span className="bi">
                    <ArrowRight />
                  </span>
                </button>
              ) : (
                <button key="request-consultation" type="submit" className="btn b1 bk-next" disabled={isPending}>
                  {isPending ? "Sending…" : "Request Consultation"}{" "}
                  <span className="bi">
                    <ArrowRight />
                  </span>
                </button>
              )}
            </div>
          </>
        )}
      </form>
    </div>
  );
}

function BookingSidebar({ step }: { step: number }) {
  return (
    <aside className="relative flex flex-col gap-8 overflow-hidden bg-ink px-9 py-10 text-white max-[900px]:hidden [&>:not([data-deco])]:relative [&>:not([data-deco])]:z-1">
      <Image src="/images/brand/logo-light.png" alt="Virtue Aesthetic Clinic" width={120} height={69} className="h-[60px] w-auto self-start object-contain" />
      <div className="flex flex-col gap-3.5">
        <p className="font-display text-[34px] leading-[1.05] font-semibold tracking-[-.035em]">Book a Consultation</p>
        <p className="text-[15px] leading-[1.65] text-mist">Tell us a little about your concern and when suits you. The clinic team will call to confirm.</p>
      </div>
      <ol className="m-0 flex list-none flex-col gap-[18px] p-0">
        {stepLabels.map((label, i) => (
          <li
            key={label}
            className={cx("flex items-center gap-3.5 text-[15px] transition-colors duration-300", i === step ? "font-medium text-white" : i < step ? "text-line" : "text-[#A9C2BD]")}
          >
            <span
              className={cx(
                "grid size-[34px] place-items-center rounded-full border text-[13px] font-semibold transition-all duration-[400ms] ease-out-soft",
                i === step ? "border-gold bg-gold text-ink shadow-[0_0_0_6px_rgba(217,185,138,.16)]" : i < step ? "border-teal bg-teal text-white" : "border-white/28",
              )}
            >{i < step ? <CheckIcon size={14} /> : i + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <div className="mt-auto flex flex-col gap-2 text-[14px] text-line [&_a]:inline-flex [&_a]:min-h-7 [&_a]:items-center [&_a]:text-inherit [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-[250ms] [&_a:hover]:text-white [&_a:hover]:underline [&_a:hover]:underline-offset-[3px]">
        <span className="kick text-[12px] text-gold">
          Prefer to talk?
        </span>
        <a href={clinic.phone.href}>Call {clinic.phone.display}</a>
        <a href={clinic.whatsapp.href} target="_blank" rel="noopener noreferrer">
          WhatsApp {clinic.whatsapp.display}
        </a>
      </div>
      <span data-deco="" aria-hidden="true" className="absolute -right-[120px] -bottom-[110px] size-[340px] animate-[bob_9s_ease-in-out_infinite] rounded-full bg-[#24504B]" />
      <span data-deco="" aria-hidden="true" className="absolute right-[30px] bottom-[110px] size-40 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-[rgba(217,185,138,.4)]" />
    </aside>
  );
}
