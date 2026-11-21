import { expect, test } from "@playwright/test";
import { fragment, humanScrollTo, isPhone, settle, skipIntro } from "./helpers";

test.beforeEach(async ({ page }) => skipIntro(page));

/** A split fragment at rest ("translate(0px, 0px)" or Firefox's "translate(0px)"). */
const FINISHED = /^translate\(0(px|%)?(, 0(px|%)?)?\)$/;

test("client navigation resets scroll and doesn't fire mid-page reveals early", async ({ page }, info) => {
  test.skip(isPhone(info), "wheel-driven; covered on desktop engines");
  test.slow(info.project.name === "webkit", "WebKit automation round-trips are slower");
  await page.goto("/about");
  await settle(page);
  await page.mouse.move(700, 400);
  for (let i = 0; i < 14; i++) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(600);
  await page.mouse.wheel(0, -200); // nav bar returns on scroll up
  await page.waitForTimeout(800);
  await page.locator('header a[aria-label="Fastrans, home"]').click();
  await page.waitForURL("/");
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => Math.round(scrollY))).toBe(0);
  // Far below the fold: not built yet (or still waiting), never already played.
  expect(await fragment(page, "numbers-title")).not.toMatch(FINISHED);
  // Scrolling there plays it.
  await humanScrollTo(page, "#numbers-title");
  await expect.poll(() => fragment(page, "numbers-title"), { timeout: 5_000 }).toMatch(FINISHED);
});

test("count-up lands on the real figures; 24/7 isn't counted", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  // Stacked on phones: bring the last counted figure on screen, as a reader would.
  await humanScrollTo(page, "#numbers [data-reveal-item]:nth-child(3) dd");
  await page.waitForTimeout(2500);
  const figures = await page.locator("#numbers dd").allTextContents();
  expect(figures).toEqual(["120k", "38", "4.8/5", "24/7"]);
});

test("reload mid-page keeps the position and doesn't replay what's on screen", async ({ page }, info) => {
  test.skip(info.project.name !== "chrome", "relies on Chromium scroll restoration timing");
  await page.goto("/");
  await settle(page);
  await page.evaluate(() => document.getElementById("numbers")!.scrollIntoView());
  await page.waitForTimeout(1500);
  const before = await page.evaluate(() => Math.round(scrollY));
  await page.reload();
  await settle(page);
  await page.waitForTimeout(800);
  expect(Math.abs((await page.evaluate(() => Math.round(scrollY))) - before)).toBeLessThan(5);
  expect(await fragment(page, "numbers-title")).toBe("unsplit");
  expect(await page.locator("#numbers dd").first().textContent()).toBe("120k");
});

test("nav tucks away on scroll down and returns on scroll up", async ({ page }, info) => {
  test.skip(isPhone(info), "wheel-driven");
  await page.goto("/services");
  await settle(page);
  await page.mouse.move(700, 400);
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 250);
    await page.waitForTimeout(60);
  }
  const nav = page.locator("body > header");
  await expect.poll(() => nav.evaluate((h) => h.style.transform)).toContain("-140%");
  await page.mouse.wheel(0, -200);
  await expect.poll(() => nav.evaluate((h) => h.style.transform)).not.toContain("-140%");
});
