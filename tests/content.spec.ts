import { expect, test } from "@playwright/test";
import { facts, type Facts } from "../src/data/facts";
import {
  a,
  b,
  choice,
  confirm,
  counsel,
  fact,
  launch,
  legal,
  openSlots,
  plain,
  resolve,
  resolveBlocks,
  rich,
  type Ctx,
  type Out,
  type OutBlock,
} from "../src/lib/rich";
import { home, cta } from "../src/i18n/dictionaries/en/home";
import { about } from "../src/i18n/dictionaries/en/about";
import { howItWorks } from "../src/i18n/dictionaries/en/how-it-works";
import { whereWeSend } from "../src/i18n/dictionaries/en/where-we-send";
import { faq } from "../src/i18n/dictionaries/en/faq";
import { contact } from "../src/i18n/dictionaries/en/contact";
import { privacy } from "../src/i18n/dictionaries/en/privacy";
import { terms } from "../src/i18n/dictionaries/en/terms";
import { getPageCopy } from "../src/i18n/pages";
import { images } from "../src/data/images";
import { storeLinks } from "../src/lib/stores";
import { REGIONS, faqItem, regionPath } from "../src/data/regions";
import { pageStatus } from "../src/lib/page-status";
import { breadcrumbs, faqPage, jsonLdString, organization } from "../src/lib/structured-data";
import { socialLinks } from "../src/lib/social";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// Pure logic: no browser involved, so run it once.
test.beforeEach(({}, info) => test.skip(info.project.name !== "chrome", "pure functions; checked once"));

const clone = (f: Facts): Facts => JSON.parse(JSON.stringify(f));
const PRE: Ctx["launch"] = { state: "pre-launch" };
const OPEN: Ctx["launch"] = { state: "open", appUrl: "https://example.com/app" };
const ctx = (f: Facts = facts, l: Ctx["launch"] = PRE, locale: Ctx["locale"] = "en"): Ctx => ({ facts: f, launch: l, locale });

/** Every fact answered: text, true, and counsel wording. */
function allFilled(): Facts {
  const f = clone(facts);
  for (const k of Object.keys(f.fill) as (keyof Facts["fill"])[]) f.fill[k] = { en: `[${k}]`, ar: `[${k}]` };
  for (const k of Object.keys(f.confirm) as (keyof Facts["confirm"])[]) f.confirm[k] = true;
  for (const k of Object.keys(f.drafted) as (keyof Facts["drafted"])[]) f.drafted[k] = true;
  for (const k of Object.keys(f.counsel) as (keyof Facts["counsel"])[]) f.counsel[k] = { en: `[${k}]`, ar: `[${k}]` };
  return f;
}

const badges = (out: Out[]) => {
  const found: string[] = [];
  const walk = (o: Out[]) =>
    o.forEach((x) => {
      if (typeof x === "string") return;
      if (x.t === "badge") found.push(`${x.kind}:${x.key}`);
      else if (x.t === "a" || x.t === "b") walk(x.body);
    });
  walk(out);
  return found;
};

test.describe("resolve: one rule per marker", () => {
  test("[FILL] inline: marker, then the value; plain strings are direction-neutral", () => {
    const copy = rich`You need ${fact("id.documents")}.`;
    expect(resolve(copy, ctx())).toEqual(["You need ", { t: "badge", kind: "fill", key: "id.documents" }, "."]);
    const f = clone(facts);
    f.fill["support.email"] = "help@example.com";
    f.fill["id.documents"] = { en: "a passport", ar: "جواز سفر" };
    expect(resolve(copy, ctx(f))).toEqual(["You need ", { t: "value", text: "a passport", neutral: false }, "."]);
    expect(resolve(copy, ctx(f, PRE, "ar"))[1]).toEqual({ t: "value", text: "جواز سفر", neutral: false });
    expect(resolve(rich`${fact("support.email")}`, ctx(f))).toEqual([{ t: "value", text: "help@example.com", neutral: true }]);
  });

  test("ISO dates are written out in the page language", () => {
    const f = clone(facts);
    f.fill["privacy.updated"] = "2027-01-31";
    expect(plain(resolve(rich`${fact("privacy.updated")}`, ctx(f)))).toBe("January 31, 2027");
    expect(plain(resolve(rich`${fact("privacy.updated")}`, ctx(f, PRE, "ar")))).toMatch(/2027/);
  });

  test("[CONFIRM]: null shows only the marker (D5), true the sentence, false nothing, with no stray spaces", () => {
    const copy = rich`Yes. ${confirm("confirm.accountFree", "It is free.")} Then verify.`;
    expect(resolve(copy, ctx())).toEqual(["Yes. ", { t: "badge", kind: "confirm", key: "confirm.accountFree" }, " Then verify."]);
    const f = clone(facts);
    f.confirm["confirm.accountFree"] = true;
    expect(resolve(copy, ctx(f))).toEqual(["Yes. It is free. Then verify."]);
    f.confirm["confirm.accountFree"] = false;
    expect(resolve(copy, ctx(f))).toEqual(["Yes. Then verify."]);
    expect(resolve(rich`${confirm("confirm.accountFree", "It is free.")}`, ctx(f))).toEqual([]);
  });

  test("choose-one answers: marker, then the yes or the no version", () => {
    const copy = rich`${choice("decision.business", { yes: "Yes.", no: "No." })}`;
    expect(badges(resolve(copy, ctx()))).toEqual(["confirm:decision.business"]);
    const f = clone(facts);
    f.confirm["decision.business"] = true;
    expect(resolve(copy, ctx(f))).toEqual(["Yes."]);
    f.confirm["decision.business"] = false;
    expect(resolve(copy, ctx(f))).toEqual(["No."]);
  });

  test("[LEGAL] on a draft: draft plus marker, approved draft, or counsel's replacement only", () => {
    const copy = rich`${legal("legal.notABank", "Not a bank.")} Next.`;
    expect(resolve(copy, ctx())).toEqual(["Not a bank. ", { t: "badge", kind: "legal", key: "legal.notABank" }, " Next."]);
    const f = clone(facts);
    f.drafted["legal.notABank"] = true;
    expect(resolve(copy, ctx(f))).toEqual(["Not a bank. Next."]);
    f.drafted["legal.notABank"] = { en: "Counsel wording.", ar: "صياغة" };
    expect(plain(resolve(copy, ctx(f)))).toBe("Counsel wording. Next.");
  });

  test("[LEGAL] with nothing drafted: marker until counsel's text is in", () => {
    const copy = rich`${counsel("terms.liability")}`;
    expect(badges(resolve(copy, ctx()))).toEqual(["counsel:terms.liability"]);
    const f = clone(facts);
    f.counsel["terms.liability"] = { en: "Liability text.", ar: "نص" };
    expect(plain(resolve(copy, ctx(f)))).toBe("Liability text.");
  });

  test("[PRE-LAUNCH] picks one wording from LAUNCH; it is never a slot", () => {
    const copy = rich`${launch({ pre: "Soon.", open: rich`Open in ${fact("company.details")}.` })}`;
    expect(resolve(copy, ctx())).toEqual(["Soon."]);
    expect(badges(resolve(copy, ctx(facts, OPEN)))).toEqual(["fill:company.details"]);
    expect([...openSlots(copy, ctx())]).toEqual([]);
    expect([...openSlots(copy, ctx(facts, OPEN))]).toEqual(["fill:company.details"]);
  });

  test("links and bold keep their slots", () => {
    const copy = rich`${a("/faq", rich`See ${fact("company.legalName")}`)} ${b("now")}`;
    expect(badges(resolve(copy, ctx()))).toEqual(["fill:company.legalName"]);
  });

  test("blocks: structured facts render as blocks; a conditional block shows only its marker while undecided", () => {
    const blocks = [
      { slot: "payout.areas" as const },
      { when: "decision.cashPickup" as const, blocks: [{ h: "Cash pickup" }, { p: rich`Check it is open.` }] },
    ];
    const none = resolveBlocks(blocks, ctx());
    expect(none).toHaveLength(2);
    expect(JSON.stringify(none)).not.toContain("Cash pickup");
    const f = clone(facts);
    f.fill["payout.areas"] = [{ h: { en: "Khartoum", ar: "الخرطوم" } }, { ul: ["A", "B"] }];
    f.confirm["decision.cashPickup"] = true;
    const filled: OutBlock[] = resolveBlocks(blocks, ctx(f));
    expect(filled.map((x) => Object.keys(x)[0])).toEqual(["h", "ul", "h", "p"]);
    f.confirm["decision.cashPickup"] = false;
    expect(resolveBlocks(blocks, ctx(f))).toHaveLength(2);
  });
});

const PAGES = { home, cta, about, howItWorks, whereWeSend, faq, contact, privacy, terms };

test.describe("draft status matches what renders", () => {
  test("with today's facts every page has open slots", () => {
    for (const [name, copy] of Object.entries(PAGES)) {
      if (name === "cta") continue;
      expect(openSlots(copy, ctx()).size, name).toBeGreaterThan(0);
    }
  });

  test("with every fact answered, no page has an open slot, before or after launch", () => {
    const f = allFilled();
    for (const l of [PRE, OPEN])
      for (const [name, copy] of Object.entries(PAGES)) expect([...openSlots(copy, ctx(f, l))], `${name} ${l.state}`).toEqual([]);
  });

  test("openSlots finds exactly the markers resolve() renders", () => {
    // Walk every Rich and Block[] in the copy and compare per value.
    const ctxs = [ctx(), ctx(facts, OPEN), ctx(allFilled())];
    const check = (value: unknown, path: string) => {
      if (!value || typeof value !== "object") return;
      if (Array.isArray(value)) {
        const isRich = value.every((n) => typeof n === "string" || (n && typeof n === "object" && "t" in n));
        const isBlocks = value.length > 0 && value.every((n) => n && typeof n === "object" && !Array.isArray(n) && !("t" in n));
        if (isRich && value.length) {
          for (const c of ctxs) expect([...openSlots(value, c)].sort(), path).toEqual([...new Set(badges(resolve(value as never, c)))].sort());
          return;
        }
        if (isBlocks && value.every((n) => ["p", "ul", "ol", "h", "slot", "when"].some((k) => k in (n as object)))) {
          for (const c of ctxs) {
            const rendered = new Set<string>();
            for (const blk of resolveBlocks(value as never, c))
              for (const part of Object.values(blk)) {
                const lists = Array.isArray(part) && Array.isArray(part[0]) ? part : [part];
                for (const l of lists) if (Array.isArray(l)) badges(l as Out[]).forEach((x) => rendered.add(x));
              }
            expect([...openSlots(value, c)].sort(), path).toEqual([...rendered].sort());
          }
          return;
        }
        value.forEach((v, i) => check(v, `${path}[${i}]`));
        return;
      }
      for (const [k, v] of Object.entries(value)) check(v, `${path}.${k}`);
    };
    for (const [name, copy] of Object.entries(PAGES)) check(copy, name);
  });
});

test.describe("Arabic copy matches the English", () => {
  /** Every slot, link target and anchor id under a path, as a sorted list. */
  function skeleton(value: unknown, path = "", out: Map<string, string[]> = new Map()) {
    if (!value || typeof value !== "object") return out;
    const add = (item: string) => {
      const top = path.split(".").slice(0, 3).join(".");
      out.set(top, [...(out.get(top) ?? []), item]);
    };
    const o = value as Record<string, unknown>;
    if (typeof o.t === "string" && "key" in o) add(`${o.t}:${o.key}`);
    if (o.t === "a") add(`a:${o.href}`);
    if (typeof o.slot === "string") add(`slot:${o.slot}`);
    if (typeof o.when === "string") add(`when:${o.when}`);
    if (typeof o.id === "string") add(`id:${o.id}`);
    for (const [k, v] of Object.entries(o)) skeleton(v, path ? `${path}.${k}` : k, out);
    return out;
  }

  test("same slots, links and ids in every section", () => {
    const en = skeleton(getPageCopy("en"));
    const ar = skeleton(getPageCopy("ar"));
    expect([...ar.keys()].sort()).toEqual([...en.keys()].sort());
    for (const [section, items] of en) expect([...(ar.get(section) ?? [])].sort(), section).toEqual([...items].sort());
  });
});

test.describe("images", () => {
  const credits = readFileSync("public/images/CREDITS.md", "utf8");
  const sources = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? sources(join(dir, f)) : [readFileSync(join(dir, f), "utf8")]));
  const code = sources("src").join("\n");

  test("every image: file matches its declared size, is sharp enough and light enough, is credited and used", async () => {
    for (const [key, img] of Object.entries(images)) {
      const file = join("public", img.src);
      const meta = await sharp(file).metadata();
      expect([meta.width, meta.height], key).toEqual([img.width, img.height]);
      // The owner's small photo is the one exception, and it is shown at 24rem or less.
      // The owner's two newer photos are about 1,150px wide: enough where they are used.
      if (!["contactPhone", "aboutCouple", "bankakShop"].includes(key)) expect(Math.max(img.width, img.height), `${key} is too small`).toBeGreaterThanOrEqual(1400);
      expect(statSync(file).size, `${key} is too heavy`).toBeLessThan(800 * 1024);
      expect(credits, `${key} has no CREDITS.md row`).toContain("`" + img.src.split("/").pop() + "`");
      expect(new RegExp(`images\\.${key}\\b|"${key}"`).test(code), `${key} is not used`).toBe(true);
    }
  });

  test("no image file is left unused", () => {
    const declared = new Set(Object.values(images).map((i) => i.src.split("/").pop()));
    const files = readdirSync("public/images").filter((f) => /\.(jpe?g|png|webp|avif)$/.test(f));
    expect(files.filter((f) => !declared.has(f))).toEqual([]);
  });
});

test("store badges: none before launch, and only for stores with a link", () => {
  const both = { appStore: "https://apps.apple.com/app/id1" as const, googlePlay: "https://play.google.com/store/apps/details?id=x" as const };
  expect(storeLinks(PRE, both)).toEqual([]);
  expect(storeLinks(OPEN, { appStore: null, googlePlay: null })).toEqual([]);
  expect(storeLinks(OPEN, { ...both, appStore: null }).map((l) => l.store)).toEqual(["googlePlay"]);
  expect(storeLinks(OPEN, both).map((l) => l.store)).toEqual(["appStore", "googlePlay"]);
});

test.describe("region pages", () => {
  test("each is a draft while its region's fact is open, and indexable once every fact is answered", () => {
    for (const r of REGIONS)
      for (const locale of ["en", "ar"] as const) {
        const now = pageStatus(regionPath(r), locale, ctx(facts, PRE, locale));
        expect(now.draft, r.slug).toBe(true);
        expect(now.open, r.slug).toContain(`fill:${r.fact}`);
        for (const l of [PRE, OPEN]) expect(pageStatus(regionPath(r), locale, ctx(allFilled(), l, locale)), `${r.slug} ${l.state}`).toEqual({ draft: false, open: [] });
      }
  });

  test("every reused FAQ answer exists in both languages", () => {
    for (const r of REGIONS)
      for (const ref of r.faq)
        for (const locale of ["en", "ar"] as const) expect(faqItem(getPageCopy(locale), ref)?.q, `${locale} ${ref}`).toBeTruthy();
  });
});

test.describe("structured data", () => {
  test("breadcrumbs: Home first, numbered, absolute URLs in the page's language", () => {
    const b = breadcrumbs("ar", [["أين نرسل", "/where-we-send"], ["المملكة المتحدة", "/send-money-to-sudan-from-uk"]]);
    const items = b.itemListElement as { position: number; name: string; item: string }[];
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[0].item).toMatch(/^https?:\/\/[^/]+\/ar$/);
    expect(items[2].item).toMatch(/\/ar\/send-money-to-sudan-from-uk$/);
  });

  test("FAQ markup: every question once facts are in, answers in plain text with no markers", () => {
    for (const locale of ["en", "ar"] as const) {
      const items = Object.values(getPageCopy(locale).faq.groups).flatMap((g) => Object.values(g.items) as { q: string; a: never }[]);
      const filled = faqPage(locale, items, ctx(allFilled(), OPEN, locale));
      const qs = filled.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
      expect(qs).toHaveLength(items.length);
      for (const q of qs) expect(q.acceptedAnswer.text, q.name).not.toMatch(/To be confirmed|قيد التأكيد|^\s*$/);
      // With today's facts an answer that is only a marker is left out, never published empty.
      for (const q of faqPage(locale, items, ctx(facts, PRE, locale)).mainEntity as typeof qs) expect(q.acceptedAnswer.text.trim()).not.toBe("");
    }
  });

  test("the JSON is safe inside a script element", () => {
    expect(jsonLdString({ x: "</script><b>" })).not.toContain("<");
  });
});

test("social links: only the profiles that are set, also in the search markup", () => {
  const none = { instagram: null, facebook: null, x: null, tiktok: null, linkedin: null, youtube: null } as const;
  expect(socialLinks(none)).toEqual([]);
  expect(organization(none)).not.toHaveProperty("sameAs");
  const some = { ...none, x: "https://x.com/example", instagram: "https://instagram.com/example" } as const;
  expect(socialLinks(some).map((l) => l.network)).toEqual(["instagram", "x"]);
  expect(organization(some).sameAs).toEqual(["https://instagram.com/example", "https://x.com/example"]);
});
