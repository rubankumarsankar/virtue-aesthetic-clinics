import { treatmentOptions } from "@/data/home";
import { serviceIndex } from "@/data/hubs";
import { getPublicServices } from "@/lib/services";
import FeaturedTreatmentsList from "./FeaturedTreatmentsList";
import imagePathMap from "../../../scripts/image-path-map.json";

const replacements = imagePathMap as Record<string, string>;

/** Server wrapper: services come from MySQL (cached, tag "services"), managed in /admin/services. */
export default async function FeaturedTreatments() {
  const services = (await getPublicServices()).map((service) => {
    const imageUrl = replacements[service.imageUrl];
    return imageUrl ? { ...service, imageUrl } : service;
  });
  // "More options" strip: only treatments whose page exists, with the link resolved here so hub data stays server-side.
  const options = treatmentOptions.flatMap((o) => (serviceIndex[o.title] ? [{ ...o, href: serviceIndex[o.title] }] : []));
  return <FeaturedTreatmentsList services={services} options={options} />;
}
