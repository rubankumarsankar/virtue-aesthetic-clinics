// Lighthouse (mobile + desktop) for the main page types. Needs `next start -p 3456` running.
import fs from "node:fs";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const pages = ["/", "/treatments", "/treatments/skin", "/treatments/skin/acne-treatment", "/treatments/laser/co2-laser-treatment", "/treatments/body-contouring", "/contact", "/doctors/dr-akshayaa-jc"];
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
const out = [];
for (const formFactor of ["mobile", "desktop"]) {
  for (const p of pages) {
    const config = formFactor === "desktop"
      ? { extends: "lighthouse:default", settings: { formFactor: "desktop", screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false }, throttlingMethod: "simulate", throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } }
      : { extends: "lighthouse:default" };
    const r = await lighthouse(`http://localhost:3456${p}`, { port: chrome.port, output: "json", logLevel: "error" }, config);
    const lhr = r.lhr;
    const a = lhr.audits;
    out.push({
      page: p, formFactor,
      scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, c]) => [k, Math.round(c.score * 100)])),
      lcp: a["largest-contentful-paint"].displayValue, cls: a["cumulative-layout-shift"].displayValue, tbt: a["total-blocking-time"].displayValue, fcp: a["first-contentful-paint"].displayValue,
      lcpElement: a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 160),
      totalBytes: a["total-byte-weight"].numericValue,
      jsBytes: (a["resource-summary"]?.details?.items ?? []).find((i) => i.resourceType === "script")?.transferSize,
      failing: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== "informative" && x.scoreDisplayMode !== "notApplicable" && x.scoreDisplayMode !== "manual").map((x) => `${x.id}${x.displayValue ? ` (${x.displayValue})` : ""}`),
    });
    console.log(formFactor, p, JSON.stringify(out.at(-1).scores), out.at(-1).lcp);
  }
}
await chrome.kill();
fs.writeFileSync("../test-reports/lighthouse-results.json", JSON.stringify(out, null, 2));
