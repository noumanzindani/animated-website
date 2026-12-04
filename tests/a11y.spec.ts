import { expect, test } from "@playwright/test";
import { ROUTES, axeViolations, isPhone, settle, skipIntro } from "./helpers";

test.beforeEach(async ({ page }) => skipIntro(page));

test("axe: no violations on any page (reduced motion)", async ({ browser, baseURL }, info) => {
  test.skip(info.project.name !== "chrome" && info.project.name !== "phone-chrome", "axe results are engine-independent");
  // One test walks every page, so its budget grows with the route list.
  test.setTimeout(8_000 * (ROUTES.length + 1));
  const context = await browser.newContext({ reducedMotion: "reduce", baseURL, viewport: page_viewport(info.project.name) });
  const page = await context.newPage();
  for (const route of [...ROUTES, "/does-not-exist"]) {
    await page.goto(route);
    await page.waitForLoadState("load");
    expect(await axeViolations(page), route).toEqual([]);
  }
  await context.close();
});

function page_viewport(project: string) {
  return project.startsWith("phone") ? { width: 390, height: 844 } : { width: 1440, height: 820 };
}

test("skip link moves focus to the visible main", async ({ page }, info) => {
  test.skip(isPhone(info), "keyboard");
  test.skip(info.project.name === "webkit", "Safari only tabs to links with Option+Tab or a system setting");
  for (const route of ["/", "/contact"]) {
    await page.goto(route);
    await settle(page);
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Skip to content");
    await page.keyboard.press("Enter");
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe("main");
  }
});

test("section headings keep their accessible names after splitting", async ({ page }) => {
  await page.goto("/");
  await settle(page);
  for (const name of ["Built for the people between places.", "Trust, designed in.", "Quick answers."]) {
    await expect(page.getByRole("region", { name })).toHaveCount(1);
  }
});

test("axe: no contrast failures with motion on (dimmed manifesto words, mid-entrance states)", async ({ page }, info) => {
  test.skip(info.project.name !== "chrome", "engine-independent");
  await skipIntro(page);
  await page.goto("/");
  await settle(page);
  // Let the manifesto's entrance build (it's one viewport ahead of the fold) while words are still unread.
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(1200);
  const violations = (await axeViolations(page)).filter((v) => v.startsWith("color-contrast"));
  expect(violations).toEqual([]);
});
