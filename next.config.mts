import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy. Inline scripts stay allowed because pages are prerendered (nonces would force
 * every page to render per request) and the JSON-LD blocks are inline. Keep the Google tag permissions
 * out of the admin panel.
 */
const tagManager = " https://www.googletagmanager.com";
const analytics = `${tagManager} https://*.google-analytics.com`;
const csp = (publicSite: boolean) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${publicSite ? tagManager : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${publicSite ? analytics : ""}`,
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}${publicSite ? analytics + " https://www.google.com" : ""}`,
  `frame-src https://maps.google.com https://www.google.com${publicSite ? tagManager : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  // Browsers ignore HSTS on plain HTTP, so this only takes effect once the site is served over HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Links prefetch the whole prerendered page (every page here is static), so content stays in the HTML and
  // navigations are instant. Partial Prefetching would need Suspense around every params read.
  partialPrefetching: false,
  poweredByHeader: false,
  images: {
    qualities: [75, 85],
    // The widest photo in /public is under 2000px, so 2048/3840 variants would only re-encode the original.
    // Fewer widths = fewer first-visit resizes on the server.
    deviceSizes: [640, 750, 828, 960, 1080, 1200, 1440, 1600, 1920],
    // Keep resized images cached (server + browser) for 7 days instead of 4 hours. Replacing a photo under the
    // same file name can take up to 7 days to reach returning visitors: give a changed photo a new file name.
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
  async headers() {
    return [
      { source: "/:path*", headers: [...securityHeaders, { key: "Content-Security-Policy", value: csp(true) }] },
      { source: "/admin/:path*", headers: [{ key: "Content-Security-Policy", value: csp(false) }] },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.virtueaestheticclinics.com" }],
        destination: "https://virtueaestheticclinics.com/:path*",
        statusCode: 301,
      },
      // The Laser Hair Removal brief names /laser-hair-removal/; the Laser hub brief and live links use /laser-hair-reduction/.
      { source: "/treatments/laser/laser-hair-removal", destination: "/treatments/laser/laser-hair-reduction", permanent: true },
    ];
  },
};

export default nextConfig;
