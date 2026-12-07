import { hairDetails } from "./hair";
import { laserDetails } from "./laser";
import { skinDetails } from "./skin";
import type { ServiceDetail } from "./types";

/** Hub path → (service slug → long-form page content). Services without an entry use the generic service layout. */
const byHub: Record<string, Record<string, ServiceDetail>> = {
  "/treatments/skin": skinDetails,
  "/treatments/hair": hairDetails,
  "/treatments/laser": laserDetails,
};

export const findServiceDetail = (hubPath: string, slug: string): ServiceDetail | undefined => byHub[hubPath]?.[slug];
