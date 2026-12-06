import { expect, test } from "@playwright/test";
import { AR_ROUTES, ROUTES } from "./helpers";

// Server output only: engine-independent, so run once.
test.beforeEach(({}, info) => test.skip(info.project.name !== "chrome", "server output; checked once"));

test("every response carries the security headers", async ({ request }) => {
  for (const path of ["/", "/ar", "/contact", "/sitemap.xml", "/og.png"]) {
    const h = (await request.get(path)).headers();
    expect(h["strict-transport-security"], path).toContain("max-age=");
    expect(h["x-content-type-options"], path).toBe("nosniff");
    expect(h["x-frame-options"], path).toBe("SAMEORIGIN");
    expect(h["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(h["content-security-policy"], path).toContain("frame-ancestors 'self'");
    expect(h["x-powered-by"], path).toBeUndefined();
  }
});

test("robots.txt advertises the sitemap only when it lists something", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = /<loc>/.test(xml);
  if (listed) expect(body).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m);
  else expect(body).not.toMatch(/Sitemap:/);
});

test("drafts are noindex and out of the sitemap; everything else is listed", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
  for (const route of [...ROUTES, ...AR_ROUTES]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const robots = (await page.locator('head meta[name="robots"]').getAttribute("content").catch(() => null)) ?? "";
    const noindex = robots.includes("noindex");
    // A visible marker or draft notice always means noindex (the reverse can be a gate, e.g. Arabic review).
    const marked = (await page.locator("main [data-slot], main [data-draft]").count()) > 0;
    if (marked) expect(noindex, `${route} shows markers but is indexable`).toBe(true);
    expect(listed.has(route), `${route}: sitemap disagrees with robots`).toBe(!noindex);
    if (noindex) expect(robots, route).toContain("follow");
  }
  for (const path of listed) expect((await request.get(path)).status(), path).toBe(200);
});

test("every page has a canonical URL, language alternates and a complete share card", async ({ page, request }) => {
  for (const route of [...ROUTES, ...AR_ROUTES]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const head = page.locator("head");
    const canonical = await head.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname, route).toBe(route);
    const english = route === "/ar" ? "/" : route.replace(/^\/ar\//, "/");
    const arabic = english === "/" ? "/ar" : `/ar${english}`;
    for (const [lang, path] of [["en", english], ["ar", arabic], ["x-default", english]]) {
      const href = await head.locator(`link[rel="alternate"][hreflang="${lang}"]`).getAttribute("href");
      expect(new URL(href!).pathname, `${route} hreflang=${lang}`).toBe(path);
    }
    for (const prop of ["og:title", "og:description", "og:url", "og:image"])
      await expect(head.locator(`meta[property="${prop}"]`), `${route} ${prop}`).toHaveCount(1);
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    const image = await head.locator('meta[property="og:image"]').getAttribute("content");
    const res = await request.get(new URL(image!).pathname);
    expect(res.headers()["content-type"], route).toBe("image/png");
  }
});

test("home has valid Organization structured data with a raster logo", async ({ page, request }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const json = JSON.parse((await page.locator('main script[type="application/ld+json"]').first().textContent())!);
  expect(json["@type"]).toBe("Organization");
  expect(json.name).toBe("Fastrans");
  const logo = await request.get(new URL(json.logo).pathname);
  expect(logo.headers()["content-type"]).toBe("image/png");
});
