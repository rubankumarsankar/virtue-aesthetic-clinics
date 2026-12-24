import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { hubServiceEntries, hubs } from "@/data/hubs";
import { treatmentsOverviewImage } from "@/data/treatments-hub";
import { findServiceDetail } from "@/data/service-details";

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
        absoluteUrl("/images/features/categories/treatments-consultation.webp"),
        absoluteUrl("/images/features/categories/skin-dermatology.webp"),
        absoluteUrl("/images/features/categories/skin-rejuvenation.webp"),
      ],
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/images/home/editorial/aesthetic-services.webp"), absoluteUrl("/images/home/editorial/why-virtue.webp")],
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: new Date("2026-12-24"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/doctors"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/images/home/editorial/clinical-assessment.webp")],
    },
    {
      url: absoluteUrl("/treatments"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl(treatmentsOverviewImage.src)],
    },
    {
      url: absoluteUrl("/doctors/dr-abinayaa-rm"),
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
      images: [absoluteUrl("/images/features/body-contouring/body-contouring-consultation.webp")],
    },
    {
      url: absoluteUrl("/treatments/lipolysis-treatment"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/treatments/double-chin-reduction"),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...hubs.flatMap((h) =>
      // Pages held back for sign-off (noindex) stay out of the sitemap.
      hubServiceEntries(h)
        .filter(({ slug }) => !findServiceDetail(h.path, slug)?.meta?.noindex)
        .map(({ slug, service }) => ({
        url: absoluteUrl(`${h.path}/${slug}`),
        lastModified: LAST_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(service.image && { images: [absoluteUrl(service.image.src)] }),
      })),
    ),
  ];
}
