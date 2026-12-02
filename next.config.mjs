// Plain JavaScript (not next.config.ts) on purpose: the production host's glibc is too old for Next's
// native SWC binary, and the WASM fallback cannot compile a TypeScript config file.

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
