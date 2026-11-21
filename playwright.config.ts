import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against the production build (`npm run test:e2e` builds
 * first). Motion behaviour differs between dev (Strict Mode double effects)
 * and production, so tests always run on `next start`.
 *
 * Projects: desktop Chrome (installed Chrome), desktop WebKit (Safari
 * engine), desktop Firefox, and phone profiles on Chrome and WebKit.
 */
const desktop = { viewport: { width: 1440, height: 820 } };

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome", ...desktop } },
    { name: "webkit", use: { ...devices["Desktop Safari"], ...desktop } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], ...desktop } },
    { name: "phone-chrome", use: { ...devices["Pixel 7"], channel: "chrome" } },
    { name: "phone-webkit", use: { ...devices["iPhone 14"] } },
  ],
});
