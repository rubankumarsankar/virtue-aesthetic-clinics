import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd(), false);
const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const url = value && URL.canParse(value) ? new URL(value) : undefined;
if (!url || url.protocol !== "https:" || url.origin !== value?.replace(/\/$/, "") ||
    !url.hostname.includes(".") || /(^|\.)(localhost|local|test|example|invalid|your-clinic-domain\.in|example\.com)$/.test(url.hostname) ||
    /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)) {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to the approved public HTTPS origin before building a release.");
}
console.log("Release origin", url.origin);
