const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["html", { outputFolder: "artifacts/playwright-report", open: "never" }]],
  outputDir: "artifacts/playwright-results",
  use: {
    baseURL: process.env.DEMO_URL || "http://127.0.0.1:3000",
    ...devices["Desktop Chrome HiDPI"],
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    colorScheme: "dark",
    reducedMotion: "no-preference",
    trace: "on",
    video: {
      mode: "on",
      size: { width: 1920, height: 1080 },
    },
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "demo-chromium",
      use: {
        browserName: "chromium",
        launchOptions: {
          headless: process.env.DEMO_HEADED !== "1",
          args: ["--hide-scrollbars"],
        },
      },
    },
  ],
  webServer: process.env.DEMO_URL
    ? undefined
    : {
        command: "npm start",
        url: "http://127.0.0.1:3000",
        reuseExistingServer: true,
        timeout: 120_000,
        stdout: "pipe",
        stderr: "pipe",
        env: {
          BROWSER: "none",
          PORT: "3000",
        },
      },
});
