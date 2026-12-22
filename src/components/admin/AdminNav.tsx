"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import { CalendarIcon, HomeIcon, PhoneIcon } from "@/components/ui/Icons";

const items: { href: string; label: string; icon: ComponentType<{ size?: number }> }[] = [
  { href: "/admin", label: "Dashboard", icon: HomeIcon },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarIcon },
  { href: "/admin/enquiries", label: "Contact enquiries", icon: PhoneIcon },
  { href: "/admin/settings", label: "Settings", icon: SettingsIcon },
  // Services (/admin/services) is hidden from the menu at the client's request; the page and its data are kept.
];

const isActive = (href: string, pathname: string | null) =>
  pathname !== null && (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

/** Static links; used directly as the Suspense fallback (no active highlight). */
export function AdminNavLinks({ pathname = null }: { pathname?: string | null }) {
  return (
    <nav className="adm-nav" aria-label="Admin">
      {items.map(({ href, label, icon: Icon }) => {
        const active = isActive(href, pathname);
        return (
          <Link key={href} href={href} className={active ? "on" : undefined} aria-current={active ? "page" : undefined}>
            <Icon size={18} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Reads the URL, so it must render inside <Suspense> on dynamic routes. */
export default function AdminNav() {
  return <AdminNavLinks pathname={usePathname()} />;
}

function SettingsIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M3 7h4m6 0h8M3 17h9m6 0h3" />
    <circle cx="10" cy="7" r="3" /><circle cx="15" cy="17" r="3" />
  </svg>;
}
