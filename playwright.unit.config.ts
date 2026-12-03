import { defineConfig } from "@playwright/test";

/**
 * Pure-logic tests (tests/content.spec.ts): no browser, no server.
 * `npx playwright test -c playwright.unit.config.ts`. The main config runs
 * them too, once, under the "chrome" project.
 */
export default defineConfig({
  testDir: "./tests",
  testMatch: "content.spec.ts",
  reporter: [["list"]],
  projects: [{ name: "chrome" }],
});
