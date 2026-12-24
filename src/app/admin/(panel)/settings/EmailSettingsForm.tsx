"use client";

import { useActionState } from "react";
import { saveEmailSettings } from "@/app/admin/actions";
import type { NotificationSettings } from "@/lib/notifications";

type MailStatus = { configured: false } | { configured: true; from: string; host: string };

export default function EmailSettingsForm({ values, mail }: { values: NotificationSettings; mail: MailStatus }) {
  const [state, action, pending] = useActionState(saveEmailSettings, { values });
  const current = state.values;
  const list = (addresses: string[]) => addresses.join(", ");

  return <form className="adm-form" action={action}>
    <h2>Email notifications</h2>
    {mail.configured
      ? <p>Emails are sent from <strong>{mail.from}</strong> through {mail.host}. Every enquiry is also saved in your dashboard.</p>
      : <div className="adm-alert" role="note">
          <strong>Email sending is not set up yet.</strong>
          <span>Add <code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code> and <code>SMTP_PASSWORD</code> to the hosting
            environment variables and restart the app. You can save the addresses below now.</span>
        </div>}

    <div className="adm-form-grid">
      <label className="adm-field wide">Send to
        <input name="to" type="email" multiple maxLength={1000} defaultValue={list(current.to)} placeholder="clinic@example.com" />
        <small>The clinic team&apos;s inbox. Separate several addresses with commas.</small>
      </label>
      <label className="adm-field">CC
        <input name="cc" type="email" multiple maxLength={1000} defaultValue={list(current.cc)} placeholder="Optional" />
        <small>Copied, and visible to the other recipients.</small>
      </label>
      <label className="adm-field">BCC
        <input name="bcc" type="email" multiple maxLength={1000} defaultValue={list(current.bcc)} placeholder="Optional" />
        <small>Copied without the others seeing it.</small>
      </label>
    </div>

    <fieldset className="adm-fieldset">
      <legend>Email the clinic about</legend>
      <div className="adm-checks">
        <label><input type="checkbox" name="notifyBooking" defaultChecked={current.notifyBooking} /> Appointment bookings</label>
        <label><input type="checkbox" name="notifyContact" defaultChecked={current.notifyContact} /> Contact page enquiries</label>
      </div>
    </fieldset>

    <fieldset className="adm-fieldset">
      <legend>Customer confirmation</legend>
      <div className="adm-checks">
        <label><input type="checkbox" name="confirmCustomer" defaultChecked={current.confirmCustomer} /> Email customers a confirmation when they give an email address</label>
      </div>
      <small>It tells them what they asked for and that the clinic will call to confirm a time. Replies go to the public email above.</small>
    </fieldset>

    {state.error && <p role="alert" className="adm-alert">{state.error}</p>}
    <div className="adm-form-foot">
      <span role="status">{!pending && state.notice ? state.notice : ""}</span>
      <button className="adm-btn" name="intent" value="test" disabled={pending}>{pending ? "Working..." : "Save and send test email"}</button>
      <button className="adm-btn primary" name="intent" value="save" disabled={pending}>{pending ? "Saving..." : "Save email settings"}</button>
    </div>
  </form>;
}
