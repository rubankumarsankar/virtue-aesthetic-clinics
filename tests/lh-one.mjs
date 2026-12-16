import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
const [url, ff = "desktop", runs = "3"] = process.argv.slice(2);
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new"] });
const cfg = ff === "desktop" ? { extends: "lighthouse:default", settings: { onlyCategories: ["performance"], formFactor: "desktop", screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } } : { extends: "lighthouse:default", settings: { onlyCategories: ["performance"] } };
for (let i = 0; i < Number(runs); i++) {
  const { lhr } = await lighthouse(url, { port: chrome.port, logLevel: "error" }, cfg);
  const shifts = lhr.audits["layout-shifts"]?.details?.items?.map((x) => `${x.score?.toFixed(3)} ${x.node?.snippet?.slice(0, 90)}`) ?? [];
  console.log(ff, url.replace("http://localhost:3456", ""), "perf", Math.round(lhr.categories.performance.score * 100), "CLS", lhr.audits["cumulative-layout-shift"].displayValue, "TBT", lhr.audits["total-blocking-time"].displayValue, shifts.join(" | "));
}
await chrome.kill();
