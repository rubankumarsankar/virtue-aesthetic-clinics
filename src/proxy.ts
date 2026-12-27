import { NextResponse, type NextRequest } from "next/server";
import { hubs, servicePagePaths } from "@/data/hubs";

const SESSION_COOKIE = "vac_admin";

const hubPaths = new Set(hubs.map((h) => h.path));
const servicePaths = new Set(servicePagePaths);

/** Prefer HTML for browser wildcards. Only an explicit, acceptable Markdown type opts in. */
function prefersMarkdown(accept: string) {
  let markdown = 0;
  let html = 0;
  for (const entry of accept.toLowerCase().split(",")) {
    const [type, ...params] = entry.split(";").map((part) => part.trim());
    const quality = Number(params.find((param) => param.startsWith("q="))?.slice(2) ?? 1);
    if (!(quality > 0 && quality <= 1)) continue;
    if (type === "text/markdown") markdown = Math.max(markdown, quality);
    if (type === "text/html") html = Math.max(html, quality);
  }
  return markdown > 0 && markdown >= html;
}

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
  }

  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) {
    if (request.headers.has("rsc") || (request.method !== "GET" && request.method !== "HEAD")) {
      return NextResponse.next();
    }
    if (prefersMarkdown(request.headers.get("accept") ?? "")) {
      const destination = new URL(pathname === "/" ? "/llms.txt" : "/api/markdown", request.url);
      if (pathname !== "/") destination.searchParams.set("path", pathname);
      return NextResponse.rewrite(destination);
    }
    // Next's HTML renderer replaces Vary with its own RSC headers. Revalidate cached
    // documents before reuse so an HTML cache hit cannot mask a Markdown request.
    return NextResponse.next({ headers: { "Cache-Control": "no-cache", Vary: "Accept" } });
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
  matcher: ["/admin/:path*", "/", "/about", "/privacy-policy", "/contact", "/doctors/:path*", "/treatments/:path*"],
};
