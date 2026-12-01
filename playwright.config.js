import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 30000,
  reporter: [["list"], ["json", { outputFile: "docs/test-results.json" }]],
  use: {
    baseURL: "http://127.0.0.1:4175/laser-dga-demo/",
    headless: true,
    reducedMotion: "reduce",
  },
  webServer: {
    command: "node scripts/serve.mjs",
    url: "http://127.0.0.1:4175/laser-dga-demo/",
    reuseExistingServer: !process.env.CI,
  },
});
