import { defineConfig, devices } from "@playwright/test";

const port = process.env.QA_PORT ?? "3456";

// QA suite for the production build. Starts `next start` on :3456 from the app folder.
// Prerequisite: `npm run build` in the app folder, and MySQL reachable with the values in ../.env.local.
export default defineConfig({
  testDir: "./e2e",
  timeout: 90_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["json", { outputFile: "../test-reports/playwright-results.json" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    ...devices["Desktop Chrome"],
    channel: "chrome", // installed Google Chrome (no browser download needed)
    reducedMotion: "reduce",
    trace: "off",
  },
  webServer: {
    command: `npx next start -p ${port}`,
    cwd: "..",
    url: `http://localhost:${port}`,
    reuseExistingServer: Boolean(process.env.QA_REUSE_SERVER), // set to test against a server you already started on :3456
    timeout: 120_000,
  },
});
