import type { ComponentProps, ReactNode } from "react";

/**
 * Shared form controls (contact form + booking modal), styled with Tailwind.
 * `size="lg"` is the roomier contact-page variant. A field's error state comes from `data-invalid`
 * on the surrounding <Field>, so controls never need their own error class.
 */

type Size = "md" | "lg";
type ClassValue = string | false | null | undefined;
export const cx = (...classes: ClassValue[]): string => classes.filter(Boolean).join(" ");

export const formGrid = (size: Size = "md") =>
  cx("grid grid-cols-2 max-[640px]:grid-cols-1", size === "lg" ? "gap-x-[18px] gap-y-[22px]" : "gap-x-4 gap-y-[18px]");

/** Look shared by inputs, selects, textareas and the phone-prefix box. */
const surface = cx(
  "w-full rounded-[14px] border border-line bg-white px-4 font-body text-[15px] font-normal text-ink outline-none",
  "transition-[border-color,box-shadow] duration-[250ms] hover:border-[#B9D3CD] placeholder:text-[#8A9B98]",
  "group-data-[invalid]/field:border-[#B4533F]!",
);
const focusRing = "focus-visible:border-teal focus-visible:shadow-[0_0_0_4px_rgba(49,104,99,.12)]";
const large = "rounded-2xl text-[16px] aria-invalid:scroll-mt-[120px] max-[760px]:scroll-mb-[100px]";

/** Chevron image comes from the --select-arrow variable in globals.css (data URLs don't belong in class names). */
const selectArrow = "cursor-pointer appearance-none bg-[image:var(--select-arrow)] bg-[position:right_16px_center] bg-no-repeat pr-10";

type FieldProps = {
  label: string;
  error?: string;
  errorId?: string;
  wide?: boolean;
  size?: Size;
  children: ReactNode;
};

/** Labelled control with its inline error message. */
export function Field({ label, error, errorId, wide, size = "md", children }: FieldProps) {
  return (
    <label data-invalid={error ? "" : undefined} className={cx("group/field flex min-w-0 flex-col gap-2", wide && "col-span-full", size === "lg" && "leading-[1.45]")}>
      <span className="text-[13px] font-semibold text-ink">{label}</span>
      {children}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </label>
  );
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <em id={id} className="block text-[12.5px] text-[#B4533F] not-italic">
      {children}
    </em>
  );
}

export function FormAlert({ children, ...props }: ComponentProps<"p">) {
  return (
    <p {...props} className="rounded-[14px] bg-[#FBEDE9] px-4 py-3 text-[14px] text-[#8E3B2B]">
      {children}
    </p>
  );
}

type WithSize<T extends "input" | "select" | "textarea"> = Omit<ComponentProps<T>, "size"> & { size?: Size };

export function TextInput({ size = "md", className, ...props }: WithSize<"input">) {
  return <input {...props} className={cx(surface, focusRing, size === "lg" ? cx(large, "min-h-[54px]") : "min-h-[52px]", className)} />;
}

export function SelectInput({ size = "md", className, children, ...props }: WithSize<"select">) {
  return (
    <select {...props} className={cx(surface, focusRing, selectArrow, size === "lg" ? cx(large, "min-h-[54px]") : "min-h-[52px]", className)}>
      {children}
    </select>
  );
}

export function TextArea({ size = "md", className, ...props }: WithSize<"textarea">) {
  return <textarea {...props} className={cx(surface, focusRing, "resize-y py-3.5 leading-[1.55]", size === "lg" ? cx(large, "min-h-[54px]") : "min-h-24", className)} />;
}

/** "+91" box with the number input inside it. */
export function PhoneInput({ size = "md", ...props }: WithSize<"input">) {
  return (
    <span
      className={cx(
        surface,
        "flex items-center gap-2.5 focus-within:border-teal focus-within:shadow-[0_0_0_4px_rgba(49,104,99,.12)]",
        size === "lg" ? "min-h-[54px] rounded-2xl text-[16px]" : "min-h-[52px]",
      )}
    >
      <span className="border-r border-line pr-2.5 leading-[1.4] font-medium text-muted">+91</span>
      <input
        {...props}
        className={cx(
          "w-full min-w-0 border-0 bg-white p-0 font-body text-ink outline-none placeholder:text-[#8A9B98]",
          size === "lg" ? cx(large, "min-h-[54px]") : "min-h-[50px] bg-transparent text-[15px]",
        )}
      />
    </span>
  );
}

/** Pill-shaped radio option. */
export function Chip({ size = "md", children, ...input }: Omit<WithSize<"input">, "type"> & { children: ReactNode }) {
  return (
    <label
      className={cx(
        "relative inline-flex cursor-pointer items-center rounded-full border border-line font-medium transition-all duration-[250ms] select-none",
        "hover:border-[#B9D3CD] hover:bg-[#F6FAF9] has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:checked]:hover:bg-ink",
        "has-[:focus-visible]:shadow-[0_0_0_4px_rgba(49,104,99,.18)]",
        size === "lg" ? "min-h-11 bg-white px-[18px] text-[14px]" : "min-h-10 px-4 text-[13.5px]",
      )}
    >
      <input {...input} type="radio" className="sr-only" />
      {children}
    </label>
  );
}

/** Consent checkbox with a drawn tick. */
export function Consent({ size = "md", children, ...input }: Omit<WithSize<"input">, "type"> & { children: ReactNode }) {
  return (
    <label className={cx("flex cursor-pointer items-start gap-3 text-[13.5px] text-muted [&_a]:text-ink [&_a]:underline-offset-[3px]", size === "lg" ? "leading-[1.45]" : "leading-[1.55]")}>
      <input
        {...input}
        type="checkbox"
        className={cx(
          "m-0 mt-px grid size-5 flex-none cursor-pointer appearance-none place-items-center rounded-md border-[1.5px] border-[#B9D3CD] bg-white transition-all duration-200",
          "checked:border-ink checked:bg-ink focus-visible:shadow-[0_0_0_4px_rgba(49,104,99,.18)]",
          "after:h-1.5 after:w-2.5 after:border-2 after:border-t-0 after:border-r-0 after:border-white after:content-['']",
          "after:[transform:rotate(-45deg)_translate(1px,-1px)_scale(0)] after:transition-transform after:duration-200 checked:after:[transform:rotate(-45deg)_translate(1px,-1px)_scale(1)]",
        )}
      />
      {children}
    </label>
  );
}

/** Round check mark shown after a successful submission (contact form + booking modal). */
export const successTick =
  "mb-3 grid size-[76px] place-items-center rounded-full bg-ink text-gold shadow-[0_0_0_10px_var(--mint)] animate-[pop_.6s_cubic-bezier(.2,.8,.2,1.4)_both]";
