import { expect, test } from "@playwright/test";
import { AR_ROUTES, ROUTES } from "./helpers";

// Server output only: engine-independent, so run once.
test.beforeEach(({}, info) => test.skip(info.project.name !== "chrome", "server output; checked once"));

const ids = (html: string) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

test("every internal link resolves, and its #anchor exists on the target page", async ({ request }) => {
  const pages = new Map<string, string>();
  const get = async (path: string) => {
    if (!pages.has(path)) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      pages.set(path, await res.text());
    }
    return pages.get(path)!;
  };
  for (const route of [...ROUTES, ...AR_ROUTES]) {
    const html = await get(route);
    const main = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>"));
    const hrefs = new Set([...main.matchAll(/<a[^>]+href="(\/[^"]*|#[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&")));
    for (const href of hrefs) {
      const [path, hash] = href.startsWith("#") ? [route, href.slice(1)] : href.split("#");
      const target = await get(path || route);
      if (hash) expect(ids(target).has(hash), `${route} → ${href}: no element with id "${hash}"`).toBe(true);
    }
  }
});

test("no duplicate ids on any page", async ({ page }) => {
  // In the live DOM: streamed HTML still holds Suspense fallbacks (a second <main>).
  for (const route of [...ROUTES, ...AR_ROUTES]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const all = await page.evaluate(() => [...document.querySelectorAll("[id]")].map((el) => el.id));
    const dupes = all.filter((id, i) => all.indexOf(id) !== i);
    expect(dupes, route).toEqual([]);
  }
});
