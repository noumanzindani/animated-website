import { expect, test, type Page } from "@playwright/test";
import { humanScrollTo, isPhone, settle, skipIntro } from "./helpers";

/** The current hero slide's name ("1 of 3"), from its line under the headline. */
const activeSlide = (page: Page) => page.locator("[data-hero-kicker][data-active]").getAttribute("aria-label");
const activePhoto = (page: Page) => page.locator("[data-hero-slide][data-active] img").getAttribute("src");
const hero = (page: Page) => page.locator('#main [aria-roledescription="carousel"]').first();

/** Leave the slider alone: pointer elsewhere and focus outside, so only autoplay can change it. */
async function handsOff(page: Page) {
  await page.mouse.move(5, page.viewportSize()!.height - 5);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.evaluate(() => window.scrollTo(0, 0));
}

/** Fire a horizontal touch swipe (pointer events, as a finger would). `towards` is where the finger ends. */
async function swipe(page: Page, towards: "left" | "right") {
  await hero(page).evaluate((el, towards) => {
    const r = el.getBoundingClientRect();
    const y = r.top + r.height / 2;
    const [from, to] = towards === "left" ? [r.right - 30, r.left + 30] : [r.left + 30, r.right - 30];
    const opts = (x: number) => ({ bubbles: true, pointerType: "touch", clientX: x, clientY: y, isPrimary: true, pointerId: 7 });
    el.dispatchEvent(new PointerEvent("pointerdown", opts(from)));
    el.dispatchEvent(new PointerEvent("pointerup", opts(to)));
  }, towards);
}

test.describe("hero slider", () => {
  test.beforeEach(async ({ page }) => {
    await skipIntro(page);
    await page.goto("/");
    await settle(page);
  });

  // Autoplay may already have moved on by the time a slow machine settles,
  // so these work from whatever slide is showing.
  const after = (label: string | null, step: number) => `${((Number(label?.split(" ")[0]) - 1 + step + 3) % 3) + 1} of 3`;

  test("autoplays: the photo and line change, the headline stays", async ({ page }) => {
    await handsOff(page);
    const headline = await page.locator("#hero-title").textContent();
    const photo = await activePhoto(page);
    const start = await activeSlide(page);
    await expect.poll(() => activeSlide(page), { timeout: 10_000 }).toBe(after(start, 1));
    expect(await activePhoto(page)).not.toBe(photo);
    expect(await page.locator("#hero-title").textContent()).toBe(headline);
    await expect(page.locator("[data-hero-kicker]:not([data-active])").first()).toHaveAttribute("aria-hidden", "true");
  });

  test("Next, Previous and the slide bar change the slide", async ({ page }) => {
    await hero(page).getByRole("button", { name: "Pause slideshow" }).click();
    const start = await activeSlide(page);
    await hero(page).getByRole("button", { name: "Next slide" }).click();
    await expect.poll(() => activeSlide(page)).toBe(after(start, 1));
    await hero(page).getByRole("button", { name: "Previous slide" }).click();
    await expect.poll(() => activeSlide(page)).toBe(start);
    const third = hero(page).getByRole("button", { name: /^Show slide 03/ });
    await third.click();
    await expect.poll(() => activeSlide(page)).toBe("3 of 3");
    await expect(third).toHaveAttribute("aria-current", "true");
  });

  test("a mouse click on a control doesn't stop autoplay", async ({ page }) => {
    await hero(page).getByRole("button", { name: "Next slide" }).click();
    const clicked = await activeSlide(page);
    // Focus stays on the button; only keyboard focus may pause.
    await expect.poll(() => activeSlide(page), { timeout: 10_000 }).toBe(after(clicked, 1));
  });

  test("Pause stops autoplay until Play", async ({ page }) => {
    await hero(page).getByRole("button", { name: "Pause slideshow" }).click();
    await expect(hero(page).getByRole("button", { name: "Play slideshow" })).toBeVisible();
    // Autoplay may already have moved on before the click (slow machines): hold whatever is showing.
    const paused = await activeSlide(page);
    await handsOff(page);
    await page.waitForTimeout(8_000);
    expect(await activeSlide(page)).toBe(paused);
  });

  test("swipe changes slide on touch", async ({ page }, info) => {
    test.skip(!isPhone(info), "touch devices");
    await hero(page).getByRole("button", { name: "Pause slideshow" }).click();
    const start = await activeSlide(page);
    await swipe(page, "left");
    await expect.poll(() => activeSlide(page)).toBe(after(start, 1));
  });

  test("the first slide is still the preloaded LCP image", async ({ page }) => {
    const preload = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLLinkElement>('link[rel="preload"][as="image"]')].some((l) =>
        (l.getAttribute("imagesrcset") ?? l.href).includes("hero-night"),
      ),
    );
    expect(preload).toBe(true);
    expect(await page.locator("[data-intro-media]").count()).toBe(1);
  });
});

test.describe("hero slider in Arabic (RTL)", () => {
  test.beforeEach(async ({ page }) => {
    await skipIntro(page);
    await page.goto("/ar");
    await settle(page);
  });

  // Pause first, then step from whatever is showing ("2 من 3" = "2 of 3").
  const nextAr = (label: string | null) => `${(Number(label?.split(" ")[0]) % 3) + 1} من 3`;

  test("labels are translated and the left arrow key moves forward", async ({ page }) => {
    await expect(page.getByRole("region", { name: "كيف يعمل Fastrans" })).toBeVisible();
    await hero(page).getByRole("button", { name: "إيقاف العرض مؤقتًا" }).click();
    const start = await activeSlide(page);
    await hero(page).getByRole("button", { name: "الشريحة التالية" }).first().press("ArrowLeft");
    await expect.poll(() => activeSlide(page)).toBe(nextAr(start));
  });

  test("swiping right moves forward on touch", async ({ page }, info) => {
    test.skip(!isPhone(info), "touch devices");
    await hero(page).getByRole("button", { name: "إيقاف العرض مؤقتًا" }).click();
    const start = await activeSlide(page);
    await swipe(page, "right");
    await expect.poll(() => activeSlide(page)).toBe(nextAr(start));
  });
});

test.describe("card sliders", () => {
  const counter = (page: Page, id: string) => page.locator(`#${id} [data-card-controls] p[dir="ltr"]`).textContent();
  const scrolled = (page: Page, id: string) => page.locator(`#${id} .card-track`).evaluate((el) => Math.abs(el.scrollLeft));

  for (const id of ["home-steps", "home-guides"]) {
    test(`${id}: Next moves one card and the counter follows`, async ({ page }) => {
      await skipIntro(page);
      await page.goto("/");
      await settle(page);
      await humanScrollTo(page, `#${id}`);
      await page.waitForTimeout(1_200);
      const track = page.locator(`#${id} .card-track`);
      const fits = await track.evaluate((el) => el.scrollWidth <= el.clientWidth + 2);
      test.skip(fits, "all cards fit at this width");
      await page.locator(`#${id}`).getByRole("button", { name: "Next slide" }).click();
      await expect.poll(() => scrolled(page, id)).toBeGreaterThan(50);
      await expect.poll(() => counter(page, id)).not.toMatch(/^01/);
    });
  }

  test("reduced motion: autoplay still runs; without JS the track still scrolls and the controls hide", async ({ browser, baseURL }) => {
    // Owner's decision (2026-12-04): sliders keep running under reduced motion.
    const reduced = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await reduced.newPage();
    await page.goto("/");
    await page.locator("#home-steps").scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    await expect.poll(() => scrolled(page, "home-steps"), { timeout: 12_000 }).toBeGreaterThan(50);
    await reduced.close();

    const noJs = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const plain = await noJs.newPage();
    await plain.goto("/");
    await expect(plain.locator("#home-steps .card-track [data-card]")).toHaveCount(3);
    await expect(plain.locator("#home-steps [data-card-controls]")).toBeHidden();
    expect(await plain.locator("#home-steps .card-track").evaluate((el) => getComputedStyle(el).overflowX)).toBe("auto");
    await noJs.close();
  });
});

test.describe("hero slider under reduced motion and without JS", () => {
  test("reduced motion: autoplay still runs, swaps are instant, Pause still holds", async ({ browser, baseURL }) => {
    // Owner's decision (2026-12-04): sliders keep running under reduced motion.
    const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await settle(page);
    await handsOff(page);
    await expect.poll(() => activeSlide(page), { timeout: 10_000 }).toBe("2 of 3");
    // No transition: the photo layers carry no wipe or zoom styles.
    expect(await page.locator("[data-hero-slide]").evaluateAll((els) => els.some((e) => (e as HTMLElement).style.clipPath))).toBe(false);
    await hero(page).getByRole("button", { name: "Pause slideshow" }).click();
    const paused = await activeSlide(page);
    await handsOff(page);
    await page.waitForTimeout(8_000);
    expect(await activeSlide(page)).toBe(paused);
    await context.close();
  });

  test("reduced motion: the band under the hero keeps looping", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await settle(page);
    const x = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector(".marquee-track")!).transform).m41);
    const before = await x();
    await page.waitForTimeout(1_000);
    expect(Math.abs((await x()) - before)).toBeGreaterThan(20);
    await context.close();
  });

  test("JavaScript disabled: slide 1 shows", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("[data-hero-slide][data-active] img")).toBeVisible();
    await expect(page.locator("[data-hero-slide]:not([data-active])").first()).toBeHidden();
    await expect(page.locator("[data-hero-kicker][data-active]")).toBeVisible();
    await context.close();
  });
});
