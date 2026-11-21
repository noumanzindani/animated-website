import { expect, test, type Page } from "@playwright/test";
import { isPhone, settle, skipIntro } from "./helpers";

async function checkMenu(page: Page) {
  const toggle = page.locator("button[aria-controls=menu-overlay]");
  const overlay = page.locator("#menu-overlay");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(overlay).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.activeElement?.textContent?.includes("About"))).toBe(true);
  // Page behind is inert and not scrollable.
  expect(await page.evaluate(() => !!document.querySelector("main")?.closest("[inert]"))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(overlay).toBeHidden({ timeout: 3_000 });
  await expect(toggle).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  expect(await page.evaluate(() => !!document.querySelector("main")?.closest("[inert]"))).toBe(false);
}

test("mobile menu: focus in, inert background, Escape restores", async ({ page }, info) => {
  test.skip(!isPhone(info), "menu is the phone/tablet navigation");
  await skipIntro(page);
  await page.goto("/");
  await settle(page);
  await checkMenu(page);
});

test("mobile menu under reduced motion", async ({ browser, baseURL }, info) => {
  test.skip(!isPhone(info), "menu is the phone/tablet navigation");
  const context = await browser.newContext({ ...info.project.use, reducedMotion: "reduce", baseURL });
  const page = await context.newPage();
  await skipIntro(page);
  await page.goto("/");
  await settle(page);
  await checkMenu(page);
  await context.close();
});

test("following a menu link navigates and closes the menu", async ({ page }, info) => {
  test.skip(!isPhone(info), "menu is the phone/tablet navigation");
  await skipIntro(page);
  await page.goto("/");
  await settle(page);
  await page.locator("button[aria-controls=menu-overlay]").click();
  await page.locator("#menu-overlay a", { hasText: "Stories" }).click();
  await page.waitForURL("/projects");
  await expect(page.locator("button[aria-controls=menu-overlay]")).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});
