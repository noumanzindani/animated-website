import { expect, test } from "@playwright/test";
import { AR_ROUTES, ROUTES, axeViolations, isPhone, settle, skipIntro } from "./helpers";

test.beforeEach(async ({ page }) => skipIntro(page));

const onlyChrome = (name: string) => name !== "chrome" && name !== "phone-chrome";

test("each language has its own lang and direction", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page.goto("/ar/about");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("Arabic pages: no horizontal overflow, header contents fit the bar", async ({ page }) => {
  for (const route of AR_ROUTES) {
    await page.goto(route);
    await settle(page);
    const fit = await page.evaluate(() => {
      const bar = document.querySelector("body > header > div")!.getBoundingClientRect();
      const kids = [...document.querySelectorAll("body > header > div > *")].map((e) => e.getBoundingClientRect());
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        outside: kids.filter((k) => k.width && (k.left < bar.left - 0.5 || k.right > bar.right + 0.5)).length,
      };
    });
    expect(fit.overflow, route).toBeLessThanOrEqual(0);
    expect(fit.outside, `${route}: header item outside the bar`).toBe(0);
  }
});

test("Arabic pages: links stay in Arabic, except the language switch", async ({ page }, info) => {
  test.skip(onlyChrome(info.project.name), "server markup; engine-independent");
  for (const route of AR_ROUTES) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const stray = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>("a[href^='/']")]
        .filter((a) => !a.hasAttribute("hreflang"))
        .map((a) => a.getAttribute("href")!)
        .filter((href) => href !== "/ar" && !href.startsWith("/ar/")),
    );
    expect(stray, route).toEqual([]);
  }
});

test("language switch keeps the page, in both directions", async ({ page }) => {
  await page.goto("/projects/close-to-home");
  await settle(page);
  if (isPhone(test.info())) await page.locator("header button[aria-controls=menu-overlay]").click();
  await page.locator("a[hreflang=ar]:visible").first().click();
  await expect(page).toHaveURL(/\/ar\/projects\/close-to-home$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await settle(page);
  if (isPhone(test.info())) await page.locator("header button[aria-controls=menu-overlay]").click();
  await page.locator("a[hreflang=en]:visible").first().click();
  await expect(page).toHaveURL(/\/projects\/close-to-home$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("axe: no violations on Arabic pages (reduced motion)", async ({ browser, baseURL }, info) => {
  test.skip(onlyChrome(info.project.name), "axe results are engine-independent");
  const viewport = isPhone(info) ? { width: 390, height: 844 } : { width: 1440, height: 820 };
  const context = await browser.newContext({ reducedMotion: "reduce", baseURL, viewport });
  const page = await context.newPage();
  for (const route of [...AR_ROUTES, "/ar/does-not-exist"]) {
    await page.goto(route);
    await page.waitForLoadState("load");
    expect(await axeViolations(page), route).toEqual([]);
  }
  await context.close();
});

test("RTL: the pinned Stories gallery travels toward the start (right) edge", async ({ page }, info) => {
  test.skip(isPhone(info), "desktop pin");
  await page.setViewportSize({ width: 1440, height: 820 });
  await page.goto("/ar");
  await settle(page);
  const travel = () =>
    page.evaluate(() => {
      const track = document.querySelector("#stories [data-gallery-item]")!.parentElement!;
      return new DOMMatrix(getComputedStyle(track).transform).m41;
    });
  const top = await page.evaluate(() => document.querySelector("#stories")!.getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => window.scrollTo(0, y + 600), top);
  await expect.poll(travel, { timeout: 5_000 }).toBeGreaterThan(100);
});

test("no-JS Arabic form answers in Arabic", async ({ browser, baseURL }, info) => {
  test.skip(onlyChrome(info.project.name), "same server path in every engine");
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/ar/contact");
  await Promise.all([page.waitForLoadState("load"), page.locator("main button[type=submit]").click()]);
  await expect(page.locator("#name-error")).toHaveText("يُرجى إدخال اسمك.");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await context.close();
});

test("English pages don't download the Arabic font", async ({ page }, info) => {
  test.skip(onlyChrome(info.project.name), "network behaviour is engine-independent");
  const fonts: string[] = [];
  page.on("request", (r) => r.resourceType() === "font" && fonts.push(r.url()));
  await page.goto("/");
  await settle(page);
  const arabic = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded" && /readex/i.test(f.family)).length,
  );
  expect(arabic).toBe(0);
  expect(fonts.length).toBeGreaterThan(0);
});

test("every English route has an Arabic twin", async ({ request }, info) => {
  test.skip(onlyChrome(info.project.name), "server output");
  for (const route of ROUTES) {
    const twin = route === "/" ? "/ar" : `/ar${route}`;
    expect((await request.get(twin)).status(), twin).toBe(200);
  }
});
