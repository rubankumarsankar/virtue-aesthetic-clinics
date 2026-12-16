import { hairHub } from "./hair";
import { laserHub } from "./laser";
import { rejuvenationHub } from "./rejuvenation";
import { skinHub } from "./skin";
import { serviceHref, type HubContent, type HubService } from "./types";

export { hairHub, laserHub, rejuvenationHub, skinHub };

export const hubs = [skinHub, hairHub, laserHub, rejuvenationHub];

export const BODY_CONTOURING_PATH = "/treatments/body-contouring";
/** Lipolysis has its own page outside the hubs (page brief: /treatments/lipolysis-treatment/). */
export const LIPOLYSIS_PATH = "/treatments/lipolysis-treatment";
export const DOUBLE_CHIN_PATH = "/treatments/double-chin-reduction";
/** Standalone Body & Face Contouring pages (no hub). */
export const contouringPaths = new Set([BODY_CONTOURING_PATH, LIPOLYSIS_PATH, DOUBLE_CHIN_PATH]);

/** Service title → canonical display data for visual cross-links. */
export const serviceCatalog: Record<string, HubService> = Object.fromEntries(
  hubs.flatMap((hub) => hub.services.items.map((service) => [service.title, service] as const)),
);

/** Service title → page URL, across every hub (plus the Body & Face Contouring pages). */
export const serviceIndex: Record<string, string> = Object.fromEntries([
  ...hubs.flatMap((h) => h.services.items.map((s) => [s.title, serviceHref(h.path, s.title, s.slug)] as const)),
  ["Body Contouring", BODY_CONTOURING_PATH],
  ["Lipolysis Treatment", LIPOLYSIS_PATH],
  ["Double Chin Reduction", DOUBLE_CHIN_PATH],
]);

export const hrefForService = (title: string) => serviceIndex[title] ?? "/treatments";

/** Every service of a hub with its URL slug (the last path segment of its page). */
export const hubServiceEntries = (hub: HubContent) =>
  hub.services.items.map((service) => ({ slug: serviceHref(hub.path, service.title, service.slug).split("/").pop() ?? "", service }));

export const findHubService = (hub: HubContent, slug: string) => hubServiceEntries(hub).find((e) => e.slug === slug)?.service;

/** Paths of every individual service page (used by the sitemap and liveRoutes). */
export const servicePagePaths = hubs.flatMap((h) => hubServiceEntries(h).map((e) => `${h.path}/${e.slug}`));
