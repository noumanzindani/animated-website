import { readFileSync } from "node:fs";
import type { Page, TestInfo } from "@playwright/test";

/** Pretend the first-visit preloader already played this session. */
export async function skipIntro(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("fastrans:intro", "1"));
}

export const isPhone = (info: TestInfo) => info.project.name.startsWith("phone");

/** Wait until the page is hydrated and settled (no preloader). */
export async function settle(page: Page) {
  await page.waitForLoadState("load");
  await page.waitForFunction(() => !document.querySelector("[data-preloader]"), null, { timeout: 15_000 });
  await page.waitForTimeout(300);
}

/**
 * Scroll like a person (wheel on desktop, keyboard elsewhere), so lazy
 * entrances get prepared one viewport ahead as they would for a visitor.
 */
export async function humanScrollTo(page: Page, selector: string) {
  for (let i = 0; i < 120; i++) {
    const top = await page.evaluate((s) => {
      const el = [...document.querySelectorAll(s)].find((e) => e.getClientRects().length);
      return el ? el.getBoundingClientRect().top : null;
    }, selector);
    if (top === null || top < 400) return;
    await page.mouse.wheel(0, 320).catch(() => page.keyboard.press("PageDown"));
    await page.waitForTimeout(60);
  }
}

/** Inline style transform of the first split fragment of a heading ("unsplit" if not split). */
export function fragment(page: Page, id: string) {
  return page.evaluate((id) => {
    const h = [...document.querySelectorAll("#" + id)].find((e) => e.getClientRects().length);
    if (!h) return null;
    const f = h.querySelector("div > div") as HTMLElement | null;
    return f ? f.style.transform : "unsplit";
  }, id);
}

const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

export async function axeViolations(page: Page) {
  await page.addScriptTag({ content: AXE });
  return page.evaluate(async () => {
    // @ts-expect-error injected global
    const res = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
      resultTypes: ["violations"],
    });
    return (res.violations as { id: string; nodes: { target: string[] }[] }[]).map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`,
    );
  });
}

export const ROUTES = [
  "/",
  "/about",
  "/how-it-works",
  "/where-we-send",
  "/send-money-to-sudan-from-usa",
  "/send-money-to-sudan-from-uk",
  "/send-money-to-sudan-from-canada",
  "/send-money-to-sudan-from-europe",
  "/faq",
  "/insights",
  "/insights/send-money-to-bankak-from-abroad",
  "/insights/sudanese-pound-exchange-rates",
  "/insights/sudan-sanctions-family-transfers",
  "/contact",
  "/privacy-policy",
  "/terms",
];

/** The same pages in Arabic (English slugs, /ar prefix). */
export const AR_ROUTES = ROUTES.map((r) => (r === "/" ? "/ar" : `/ar${r}`));
