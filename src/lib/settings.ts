import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { clinic } from "@/data/site";
import { isDbConfigured, query } from "./db";

export const settingsTag = "clinic-settings";
export const defaults = {
  email: clinic.emailContact.display,
  opens: clinic.openingHours[0].opens,
  closes: clinic.openingHours[0].closes,
  ...clinic.social,
};

export async function readSettings() {
  const [row] = await query<RowDataPacket & typeof defaults>(
    "SELECT email, opens, closes, instagram, facebook, youtube FROM clinic_settings WHERE id = 1",
  );
  return row ?? defaults;
}

function displayTime(value: string) {
  const [hour, minutes] = value.split(":");
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? "AM" : "PM"}`;
}

export async function publicClinic(): Promise<typeof clinic> {
  "use cache";
  cacheTag(settingsTag);
  cacheLife("hours");
  if (!isDbConfigured()) return clinic;
  try {
    const { email, opens, closes, instagram, facebook, youtube } = await readSettings();
    return {
      ...clinic,
      emailContact: { display: email, href: "mailto:" + email },
      openingHours: [{ ...clinic.openingHours[0], opens, closes }],
      hours: `Mon \u2013 Sun: ${displayTime(opens)} \u2013 ${displayTime(closes)} (Open 7 Days)`,
      social: { instagram, facebook, youtube },
    };
  } catch {
    cacheLife("minutes");
    return clinic;
  }
}
