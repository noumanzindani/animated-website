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
  [1440, 790],
  [1366, 650],
  [1024, 700],
]) {
  test(`pinned Stories frame fits a ${w}x${h} window`, async ({ page }, info) => {
    test.skip(isPhone(info), "desktop layout");
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/");
    await settle(page);
    const top = await page.evaluate(() => document.getElementById("stories")!.getBoundingClientRect().top + scrollY);
    await page.evaluate((y) => window.scrollTo(0, y + 5), top);
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => ({
      pinned: !!document.querySelector(".pin-spacer"),
      bottom: Math.max(...[...document.querySelectorAll("#stories article")].map((a) => a.getBoundingClientRect().bottom)),
      ih: innerHeight,
    }));
    expect(r.pinned).toBe(true);
    expect(r.bottom).toBeLessThanOrEqual(r.ih);
  });
}

test("keyboard focus on a gallery card brings it fully into view", async ({ page }, info) => {
  test.skip(isPhone(info), "desktop gallery");
  await page.goto("/");
  await settle(page);
  await page.locator("#stories [data-gallery-item] a").nth(2).focus();
  await page.waitForTimeout(800);
  const box = await page.locator("#stories [data-gallery-item]").nth(2).boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(vw);
});
