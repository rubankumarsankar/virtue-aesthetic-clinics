"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One delegated click listener for the whole site:
 * - any link with data-track="event_name" (optional data-track-label) is tracked as that event;
 * - tel:, WhatsApp and /contact links are tracked automatically.
 * Lets server-rendered components be tracked without turning them into client components.
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const label = a.dataset.trackLabel ?? a.textContent?.trim().slice(0, 80);
      if (a.dataset.track) track(a.dataset.track, { label, href });
      else if (href.startsWith("tel:")) track("phone_click", { href });
      else if (href.includes("wa.me/")) track("whatsapp_click", { href });
      else if (/^\/contact\/?$/.test(href)) track("contact_click", { label });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
