import { NextResponse, type NextRequest } from "next/server";
import { hubs, servicePagePaths } from "@/data/hubs";

const SESSION_COOKIE = "vac_admin";

const hubPaths = new Set(hubs.map((h) => h.path));
const servicePaths = new Set(servicePagePaths);

/**
 * Admin: optimistic gate that bounces visitors without a session cookie to the login page early.
 * The real check (signature + expiry) happens in requireAdmin() for every read and action.
 *
 * Treatments: unknown service slugs get a real 404. With Cache Components the service page streams
 * its shell before notFound() runs, which would otherwise answer 200 (a soft 404).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/treatments/")) {
    const path = pathname.replace(/\/+$/, "");
    const hub = path.slice(0, path.lastIndexOf("/"));
    if (hubPaths.has(hub) && !servicePaths.has(path)) {
      return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
    }
    return NextResponse.next();
  }

  if (pathname === "/admin/login") return NextResponse.next();

  if (!request.cookies.has(SESSION_COOKIE)) {
    const url = new URL("/admin/login", request.url);
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/treatments/:hub/:service"],
};
