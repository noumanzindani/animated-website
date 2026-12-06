import { expect, test } from "@playwright/test";
import { settle, skipIntro } from "./helpers";

test("the footer assembles at the page end, on one line", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/about");
  await settle(page);
  for (let i = 0; i < 40; i++) {
    await page.mouse.wheel(0, 800).catch(() => page.keyboard.press("End"));
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(2_000);
  const lockup = await page.evaluate(() => {
    const word = document.querySelector("[data-footer-word]")!;
    const chars = [...word.querySelectorAll("div")].filter((d) => d.textContent?.length === 1);
    const tops = (chars.length ? chars : [word]).map((c) => Math.round(c.getBoundingClientRect().top));
    return { lines: new Set(tops).size, text: word.textContent };
  });
  expect(lockup.text).toBe("Fastrans");
  expect(lockup.lines).toBe(1);
});

test("Back to top returns to the start and focuses the content", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/contact");
  await settle(page);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5_000 }).toBeLessThan(2);
  expect(await page.evaluate(() => document.activeElement?.id)).toBe("main");
});

test("reduced motion: footer fully visible, nothing split", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(800);
  const state = await page.evaluate(() => ({
    split: document.querySelectorAll("footer [data-footer-word] div").length,
    hidden: [...document.querySelectorAll("footer a, footer p, footer button, footer [data-logo-bar]")].filter((e) => {
      const cs = getComputedStyle(e);
      return cs.visibility === "hidden" || cs.opacity === "0";
    }).length,
  }));
  expect(state).toEqual({ split: 0, hidden: 0 });
  await context.close();
});
