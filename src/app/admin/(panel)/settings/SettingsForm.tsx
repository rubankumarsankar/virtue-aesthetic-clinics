"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/actions";
import type { defaults } from "@/lib/settings";

export default function SettingsForm({ values }: { values: typeof defaults }) {
  const [state, action, pending] = useActionState(saveSettings, { values });
  const current = state.values;
  return <form className="adm-form" action={action}>
    <h2>Clinic contact</h2>
    <div className="adm-form-grid">
      <label className="adm-field wide">Public email
        <input name="email" type="email" required maxLength={254} defaultValue={current.email} />
        <small>This address appears on the website. Customers who reply to a confirmation email reach it here.</small>
      </label>
      <label className="adm-field">Opens daily (IST)
        <input name="opens" type="time" required defaultValue={current.opens} />
      </label>
      <label className="adm-field">Closes daily (IST)
        <input name="closes" type="time" required defaultValue={current.closes} />
      </label>
    </div>
    <h2>Social profiles</h2>
    <p>Enter an HTTPS profile link or leave it blank to hide the icon.</p>
    <div className="adm-form-grid">
      {(["instagram", "facebook", "youtube"] as const).map(key =>
        <label key={key} className="adm-field wide">
          {{ instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" }[key]}
          <input name={key} type="url" maxLength={512} defaultValue={current[key]} placeholder={"https://www." + key + ".com/"} />
        </label>
      )}
    </div>
    {state.error && <p role="alert" className="adm-alert">{state.error}</p>}
    <div className="adm-form-foot">
      <span role="status">{state.saved && !pending ? "Settings saved." : ""}</span>
      <button className="adm-btn primary" disabled={pending}>{pending ? "Saving..." : "Save settings"}</button>
    </div>
  </form>;
}
