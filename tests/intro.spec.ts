import { expect, test } from "@playwright/test";
import { settle, skipIntro } from "./helpers";

test.describe("first-load intro", () => {
  test("first visit: preloader covers, then lifts and the hero enters", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-preloader]")).toBeVisible();
    // Floor 1.25s, asset ceiling 2.5s, plus the exit: well under 8s.
    await expect(page.locator("[data-preloader]")).toHaveCount(0, { timeout: 8_000 });
    expect(await page.evaluate(() => sessionStorage.getItem("fastrans:intro"))).toBe("1");
    // Scroll unlocked afterwards.
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  });

  test("reload in the same session: no preloader, hero left as rendered", async ({ page }) => {
    await skipIntro(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const display = await page.evaluate(() => {
      const el = document.querySelector("[data-preloader]");
      return el ? getComputedStyle(el).display : "gone";
    });
    expect(display).not.toBe("flex");
    await settle(page);
    // No entrance replay over server HTML: the headline is never split.
    for (let i = 0; i < 4; i++) {
      expect(await page.locator("#hero-title div").count()).toBe(0);
      await page.waitForTimeout(200);
    }
  });

  test("reduced motion: no preloader, nothing hidden", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await context.newPage();
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.hasAttribute("data-intro"))).toBe(false);
    await page.waitForTimeout(800);
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll("main h1, main h2, main p")].filter((e) => {
          // Slider slides other than the current one are hidden by design, not by motion.
          if (e.closest('[aria-roledescription="slide"]:not([data-active])')) return false;
          const cs = getComputedStyle(e);
          return cs.visibility === "hidden" || cs.opacity === "0";
        }).length,
    );
    expect(hidden).toBe(0);
    await context.close();
  });

  test("JavaScript disabled: no overlay, content visible", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/");
    expect(await page.locator("[data-preloader]").evaluate((el) => getComputedStyle(el).display)).toBe("none");
    await expect(page.locator("#hero-title")).toBeVisible();
    await context.close();
  });
});
