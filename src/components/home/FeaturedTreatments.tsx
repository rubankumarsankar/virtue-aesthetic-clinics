import { treatmentOptions, treatments } from "@/data/home";
import { serviceIndex } from "@/data/hubs";
import { getPublicServices } from "@/lib/services";
import FeaturedTreatmentsList from "./FeaturedTreatmentsList";

const legacyImages = new Set([
  "/treatment-thumbnails/01-skin-treatment.png",
  "/treatment-thumbnails/02-pigmentation-treatment.png",
  "/treatment-thumbnails/03-hair-loss-treatment.png",
  "/treatment-thumbnails/04-laser-hair-reduction.png",
  "/concerns/04-skin-ageing-and-rejuvenation.png",
  "/hero/03-right-hair-portrait.png",
  "/images/home/03-concerns/acne.webp",
  "/images/home/03-concerns/pigmentation.webp",
  "/images/home/06-treatment-options/laser.webp",
  "/images/generated/hair-scalp.png",
  "/images/generated/skin-rejuvenation.png",
]);

const withoutTrailingSlash = (link: string) => link.replace(/\/$/, "");

/** Server wrapper: services come from MySQL (cached, tag "services"), managed in /admin/services. */
export default async function FeaturedTreatments() {
  const services = (await getPublicServices()).map((service) => {
    if (!legacyImages.has(service.imageUrl)) return service;
    const treatment = treatments.find((item) => withoutTrailingSlash(item.link) === withoutTrailingSlash(service.link));
    if (!treatment) return service;
    return { ...service, imageUrl: treatment.image.src, imageAlt: treatment.image.alt };
  });
  // "More options" strip: only treatments whose page exists, with the link resolved here so hub data stays server-side.
  const options = treatmentOptions.flatMap((o) => (serviceIndex[o.title] ? [{ ...o, href: serviceIndex[o.title] }] : []));
  return <FeaturedTreatmentsList services={services} options={options} />;
}
