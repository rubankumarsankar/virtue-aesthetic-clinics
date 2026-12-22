import { Suspense } from "react";
import { DbErrorNotice, PageHeader, Panel, TableSkeleton } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { readSettings } from "@/lib/settings";
import SettingsForm from "./SettingsForm";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return <>
    <PageHeader title="Settings" subtitle="Manage the clinic details visitors see on the website." />
    <Suspense fallback={<TableSkeleton rows={5} />}><SettingsPanel /></Suspense>
  </>;
}

async function SettingsPanel() {
  await requireAdmin();
  let values;
  try {
    values = await readSettings();
  } catch (error) {
    return <DbErrorNotice error={error} />;
  }
  return <Panel><SettingsForm values={values} /></Panel>;
}
