import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { hubServiceEntries, hubs } from "@/data/hubs";
import { treatmentsOverviewImage } from "@/data/treatments-hub";

/** Bump when page content meaningfully changes (a static date keeps the sitemap prerenderable). */
const LAST_UPDATED = new Date("2026-11-24");

/** Only routes that exist. Add treatment / doctor / blog pages here as they are built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        absoluteUrl("/images/generated/treatments-consultation.png"),
        absoluteUrl("/images/generated/skin-dermatology.png"),
        absoluteUrl("/images/generated/skin-rejuvenation.png"),
      ],
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/treatments"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl(treatmentsOverviewImage.src)],
    },
    ...hubs.map((hub) => ({
      url: absoluteUrl(hub.path),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      ...(hub.hero.image && { images: [absoluteUrl(hub.hero.image.src)] }),
    })),
    {
      url: absoluteUrl("/treatments/body-contouring"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [absoluteUrl("/images/generated/body-contouring.png")],
    },
    ...hubs.flatMap((h) =>
      hubServiceEntries(h).map(({ slug, service }) => ({
        url: absoluteUrl(`${h.path}/${slug}`),
        lastModified: LAST_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(service.image && { images: [absoluteUrl(service.image.src)] }),
      })),
    ),
  ];
}
