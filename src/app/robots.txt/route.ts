import { absoluteUrl, siteConfig } from "@/lib/seo";

// A single group applies the same usage preferences and admin exclusion to every crawler.
export function GET() {
  const rules = [
    "User-agent: *",
    "Content-Signal: search=yes, ai-train=no",
    "Allow: /",
    "Disallow: /admin",
    "",
    `Host: ${siteConfig.url}`,
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ];
  return new Response(rules.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
