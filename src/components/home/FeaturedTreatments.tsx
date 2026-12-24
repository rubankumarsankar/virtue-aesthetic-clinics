import { treatmentOptions } from "@/data/home";
import { serviceIndex } from "@/data/hubs";
import { getPublicServices } from "@/lib/services";
import FeaturedTreatmentsList from "./FeaturedTreatmentsList";

/** Server wrapper: services come from MySQL (cached, tag "services"), managed in /admin/services. */
export default async function FeaturedTreatments() {
  // Old image paths in the database are updated by migration 5 (src/lib/migrations.ts).
  const services = await getPublicServices();
  // "More options" strip: only treatments whose page exists, with the link resolved here so hub data stays server-side.
  const options = treatmentOptions.flatMap((o) => (serviceIndex[o.title] ? [{ ...o, href: serviceIndex[o.title] }] : []));
  return <FeaturedTreatmentsList services={services} options={options} />;
}
