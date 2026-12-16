// Plain JavaScript (not next.config.ts) on purpose: the production host's glibc is too old for Next's
// native SWC binary, and the WASM fallback cannot compile a TypeScript config file.

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy. Inline scripts stay allowed because pages are prerendered (nonces would force
 * every page to render per request) and the JSON-LD blocks are inline. The only third-party content is the
 * Google Maps embed. If you add Google Tag Manager or GA4 later, add their origins to script-src, img-src and
 * connect-src.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src https://maps.google.com https://www.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Browsers ignore HSTS on plain HTTP, so this only takes effect once the site is served over HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // The Laser Hair Removal brief names /laser-hair-removal/; the Laser hub brief and live links use /laser-hair-reduction/.
      { source: "/treatments/laser/laser-hair-removal", destination: "/treatments/laser/laser-hair-reduction", permanent: true },
    ];
  },
};

export default nextConfig;
