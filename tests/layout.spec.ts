import { expect, test } from "@playwright/test";
import { ROUTES, isPhone, settle, skipIntro } from "./helpers";

test.beforeEach(async ({ page }) => skipIntro(page));

test("no horizontal overflow on any page", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    await settle(page);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth, route).toBeLessThanOrEqual(clientWidth);
  }
});

for (const [w, h] of [
  [1440, 820],
  [1366, 650],
  [1024, 700],
]) {
  test(`hero fits a ${w}x${h} window: buttons in view, headline clear of the floating cards`, async ({ page }, info) => {
    test.skip(isPhone(info), "desktop layout");
    await page.setViewportSize({ width: w, height: h });
    for (const route of ["/", "/ar"]) {
      await page.goto(route);
      await settle(page);
      const r = await page.evaluate(() => {
        const title = document.getElementById("hero-title")!.getBoundingClientRect();
        const card = document.querySelector("[data-hero-card]")!.getBoundingClientRect();
        const buttons = [...document.querySelectorAll("#main a[class*='h-14']")].slice(0, 2).map((a) => a.getBoundingClientRect().bottom);
        const rtl = document.documentElement.dir === "rtl";
        return { overlap: rtl ? card.right - title.left : title.right - card.left, bottom: Math.max(...buttons), ih: innerHeight };
      });
      expect(r.bottom, `${route}: hero buttons below the fold`).toBeLessThanOrEqual(r.ih);
      // The photo is a full-bleed background now; the headline must stay clear of the floating card.
      expect(r.overlap, `${route}: headline runs into the floating card`).toBeLessThanOrEqual(0);
    }
  });
}
