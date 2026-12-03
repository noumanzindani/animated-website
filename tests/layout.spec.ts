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
  test(`hero fits a ${w}x${h} window: buttons in view, headline clear of the photo`, async ({ page }, info) => {
    test.skip(isPhone(info), "desktop layout");
    await page.setViewportSize({ width: w, height: h });
    for (const route of ["/", "/ar"]) {
      await page.goto(route);
      await settle(page);
      const r = await page.evaluate(() => {
        const title = document.getElementById("hero-title")!.getBoundingClientRect();
        const frame = document.querySelector("[data-hero-frame]")!.getBoundingClientRect();
        const buttons = [...document.querySelectorAll("#main a[class*='h-14']")].slice(0, 2).map((a) => a.getBoundingClientRect().bottom);
        const rtl = document.documentElement.dir === "rtl";
        return { overlap: rtl ? frame.right - title.left : title.right - frame.left, bottom: Math.max(...buttons), ih: innerHeight };
      });
      expect(r.bottom, `${route}: hero buttons below the fold`).toBeLessThanOrEqual(r.ih);
      // The headline may overlap the photo a little (editorial layering), never run across it.
      expect(r.overlap, `${route}: headline runs over the photo`).toBeLessThan(120);
    }
  });
}
