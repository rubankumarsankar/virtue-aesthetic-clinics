"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { saveServiceAction, type ServiceFormState } from "@/app/admin/actions";
import type { Service } from "@/lib/services";

const categories = ["Skin", "Hair", "Laser", "Aesthetics", "Body"] as const;
const validImage = (src: string) => /^\/[\w\-/.]+\.(png|jpe?g|webp|avif)$/i.test(src);

export default function ServiceForm({ service, nextSortOrder = 0 }: { service?: Service; nextSortOrder?: number }) {
  const [state, formAction, pending] = useActionState<ServiceFormState, FormData>(saveServiceAction, {});
  const [imageUrl, setImageUrl] = useState(service?.imageUrl ?? "");
  const e = state.errors ?? {};
  // After an error, show what was typed (React resets the form after the action); otherwise the stored service.
  const v = state.values;
  const val = (k: keyof NonNullable<typeof v>, stored: string | number | undefined) => (v ? v[k] : stored === undefined ? undefined : String(stored));
  const checked = (k: "isPublished" | "isFeatured", stored: boolean | undefined) => (v ? v[k] === "on" : (stored ?? true));

  return (
    <form action={formAction} className="adm-form" noValidate>
      {service && <input type="hidden" name="id" value={service.id} />}
      {state.error && (
        <p className="adm-alert" role="alert">
          {state.error}
        </p>
      )}

      <div className="adm-form-grid">
        <Field label="Title *" error={e.title}>
          <input name="title" required maxLength={160} defaultValue={val("title", service?.title)} placeholder="e.g. Acne Treatment" />
        </Field>
        <Field label="Slug" error={e.slug} hint="Leave blank to generate from the title.">
          <input name="slug" maxLength={120} defaultValue={val("slug", service?.slug)} placeholder="acne-treatment" />
        </Field>
        <Field label="Category *" error={e.category}>
          <select name="category" defaultValue={val("category", service?.category) ?? "Skin"}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Sort order" error={e.sortOrder} hint="Lower numbers show first.">
          <input name="sortOrder" type="number" min={0} step={1} defaultValue={val("sortOrder", service?.sortOrder ?? nextSortOrder)} />
        </Field>
        <Field label="Summary *" error={e.summary} wide hint="Shown on the home page. 10–600 characters.">
          <textarea name="summary" rows={3} maxLength={600} defaultValue={val("summary", service?.summary)} />
        </Field>
        <Field label="Page link" error={e.link} wide hint="Where the row links to, e.g. /treatments/skin/acne-treatment/">
          <input name="link" defaultValue={val("link", service?.link)} placeholder="/treatments/…" />
        </Field>
        <Field label="Image path" error={e.imageUrl} hint="A file in /public, e.g. /images/features/categories/skin-dermatology-800x450.webp">
          <input name="imageUrl" value={imageUrl} onChange={(ev) => setImageUrl(ev.target.value.trim())} placeholder="/images/features/…" />
        </Field>
        <Field label="Image description" error={e.imageAlt} hint="Describe what the image shows. Include the treatment name if it helps explain the scene.">
          <input name="imageAlt" maxLength={255} defaultValue={val("imageAlt", service?.imageAlt)} />
        </Field>
      </div>

      {validImage(imageUrl) && (
        <div className="adm-preview">
          <Image src={imageUrl} alt="Preview" width={160} height={106} style={{ objectFit: "cover" }} />
          <span>Preview</span>
        </div>
      )}

      <div className="adm-checks">
        <label>
          <input type="checkbox" name="isPublished" defaultChecked={checked("isPublished", service?.isPublished)} /> Published (visible on the website)
        </label>
        <label>
          <input type="checkbox" name="isFeatured" defaultChecked={checked("isFeatured", service?.isFeatured)} /> Featured on the home page
        </label>
      </div>

      <div className="adm-form-foot">
        <Link href="/admin/services" className="adm-btn ghost">
          Cancel
        </Link>
        <button type="submit" className="adm-btn primary" disabled={pending}>
          {pending ? "Saving…" : service ? "Save changes" : "Create service"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, hint, wide, children }: { label: string; error?: string; hint?: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`adm-field${wide ? " wide" : ""}${error ? " invalid" : ""}`}>
      <span>{label}</span>
      {children}
      {error ? <em>{error}</em> : hint && <small>{hint}</small>}
    </label>
  );
}
