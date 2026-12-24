import { Suspense } from "react";
import { DbErrorNotice, PageHeader, Panel, TableSkeleton } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { mailStatus } from "@/lib/mail";
import { readNotificationSettings } from "@/lib/notifications";
import { readSettings } from "@/lib/settings";
import EmailSettingsForm from "./EmailSettingsForm";
import SettingsForm from "./SettingsForm";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return <>
    <PageHeader title="Settings" subtitle="Manage the clinic details visitors see, and who is emailed about enquiries." />
    <Suspense fallback={<TableSkeleton rows={5} />}><SettingsPanel /></Suspense>
  </>;
}

async function SettingsPanel() {
  await requireAdmin();
  let values, notifications;
  try {
    [values, notifications] = await Promise.all([readSettings(), readNotificationSettings()]);
  } catch (error) {
    return <DbErrorNotice error={error} />;
  }
  return <div className="adm-stack">
    <Panel><SettingsForm values={values} /></Panel>
    <Panel><EmailSettingsForm values={notifications} mail={mailStatus()} /></Panel>
  </div>;
}
