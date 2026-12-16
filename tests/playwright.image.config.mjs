import base from "./playwright.config.mjs";

export default {
  ...base,
  webServer: {
    ...base.webServer,
    reuseExistingServer: true,
  },
};
