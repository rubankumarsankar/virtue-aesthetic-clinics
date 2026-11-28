import { hairHub } from "./hair";
import { laserHub } from "./laser";
import { rejuvenationHub } from "./rejuvenation";
import { skinHub } from "./skin";
import { serviceHref } from "./types";

export { hairHub, laserHub, rejuvenationHub, skinHub };

export const hubs = [skinHub, hairHub, laserHub, rejuvenationHub];

export const BODY_CONTOURING_PATH = "/treatments/body-contouring";

/** Service title → page URL, across every hub (plus Body Contouring). */
export const serviceIndex: Record<string, string> = Object.fromEntries([
  ...hubs.flatMap((h) => h.services.items.map((s) => [s.title, serviceHref(h.path, s.title, s.slug)] as const)),
  ["Body Contouring", BODY_CONTOURING_PATH],
]);

export const hrefForService = (title: string) => serviceIndex[title] ?? "/treatments";
