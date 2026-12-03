// Relative imports: the Playwright fixture tests load this file directly.
import { formatDate } from "./utils";
import type { ConfirmKey, CounselKey, DraftedKey, FactBlock, Facts, FillKey, Launch, Text } from "../data/facts";

/**
 * Copy with slots. Page copy is written as
 *
 *   rich`You will need ${fact("id.documents")}.`
 *
 * so a business fact never sits in a dictionary: the copy only names the key,
 * and the value comes from src/data/facts.ts. An unknown key is a type error.
 *
 * `resolve()` is the single place that decides what a slot shows. The page
 * renderer (RichText, Blocks) and the draft check (page-status) both call it,
 * so a page can never render a marker without also being hidden from search.
 */

export type Node =
  | string
  /** [FILL] inline: the value, or a "To be confirmed" marker. */
  | { t: "fact"; key: FillKey }
  /** [CONFIRM]: the sentence shows only when true; null shows a marker, false shows nothing. */
  | { t: "confirm"; key: ConfirmKey; body: Rich }
  /** "Choose one" answers: null shows a marker. */
  | { t: "choice"; key: ConfirmKey; yes: Rich; no: Rich }
  /** [LEGAL] on drafted wording: the draft plus a "Legal review pending" marker; approved, the draft alone; counsel's text replaces it. */
  | { t: "legal"; key: DraftedKey; draft: Rich }
  /** [LEGAL] with nothing drafted: "To be written by counsel" until counsel's text is in. */
  | { t: "counsel"; key: CounselKey }
  /** [PRE-LAUNCH]: one of two wordings, chosen by LAUNCH. Not a slot. */
  | { t: "launch"; pre: Rich; open: Rich }
  | { t: "a"; href: string; body: Rich }
  | { t: "b"; body: Rich };

export type Rich = Node[];

export function rich(strings: TemplateStringsArray, ...values: Array<Node | Rich>): Rich {
  const out: Rich = [];
  strings.forEach((s, i) => {
    if (s) out.push(s);
    if (i < values.length) {
      const v = values[i];
      if (Array.isArray(v)) out.push(...v);
      else out.push(v);
    }
  });
  return out;
}

const asRich = (v: Rich | string): Rich => (typeof v === "string" ? [v] : v);

export const fact = (key: FillKey): Node => ({ t: "fact", key });
export const confirm = (key: ConfirmKey, body: Rich | string): Node => ({ t: "confirm", key, body: asRich(body) });
export const choice = (key: ConfirmKey, answers: { yes: Rich | string; no: Rich | string }): Node => ({
  t: "choice",
  key,
  yes: asRich(answers.yes),
  no: asRich(answers.no),
});
export const legal = (key: DraftedKey, draft: Rich | string): Node => ({ t: "legal", key, draft: asRich(draft) });
export const counsel = (key: CounselKey): Node => ({ t: "counsel", key });
export const launch = (v: { pre: Rich | string; open: Rich | string }): Node => ({
  t: "launch",
  pre: asRich(v.pre),
  open: asRich(v.open),
});
/** Internal link. `href` is locale-free ("/faq#faq-cost"); the renderer adds the language prefix. */
export const a = (href: `/${string}`, body: Rich | string): Node => ({ t: "a", href, body: asRich(body) });
export const b = (body: Rich | string): Node => ({ t: "b", body: asRich(body) });

/** Plain (non-rich) copy that differs before and after launch: headings, button labels. */
export type Launchable<T> = { pre: T; open: T };
export const byLaunch = <T>(v: Launchable<T>, l: Launch): T => (l.state === "open" ? v.open : v.pre);

/** Block-level copy for long pages. */
export type Block =
  | { p: Rich }
  | { ul: Rich[] }
  | { ol: Rich[] }
  /** Sub-heading. `id` makes it a link target (page-prefixed, e.g. "send-from-uk"). */
  | { h: string; id?: string }
  /** A structured fact: paragraphs, lists and sub-headings from facts.ts, or a marker. */
  | { slot: FillKey }
  /** A block that exists only if a decision is true. null shows only a marker (D5); false removes it. */
  | { when: ConfirmKey; blocks: Block[] };

export type SlotKind = "fill" | "confirm" | "legal" | "counsel";

export type Out =
  | string
  | { t: "badge"; kind: SlotKind; key: string }
  /** A filled fact. `neutral` values (emails, numbers) are wrapped dir="ltr". */
  | { t: "value"; text: string; neutral: boolean }
  | { t: "a"; href: string; body: Out[] }
  | { t: "b"; body: Out[] };

export type OutBlock =
  | { p: Out[] }
  | { ul: Out[][] }
  | { ol: Out[][] }
  | { h: Out[]; id?: string }
  | { link: string; text: Out[] };

export type Ctx = { facts: Facts; launch: Launch; locale: "en" | "ar" };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function text(v: Text, ctx: Ctx): Out {
  if (typeof v !== "string") return { t: "value", text: v[ctx.locale], neutral: false };
  // ISO dates are written out in the page language.
  if (ISO_DATE.test(v)) return { t: "value", text: formatDate(v, ctx.locale), neutral: false };
  return { t: "value", text: v, neutral: true };
}

const badge = (kind: SlotKind, key: string): Out => ({ t: "badge", kind, key });

/** A fact used inline. Structured values are flattened to their text. */
function inlineFact(key: FillKey, ctx: Ctx): Out[] {
  const v = ctx.facts.fill[key];
  if (v === null) return [badge("fill", key)];
  if (!Array.isArray(v)) return [text(v, ctx)];
  const parts: Out[] = [];
  const push = (t: Text) => {
    if (parts.length) parts.push(" ");
    parts.push(text(t, ctx));
  };
  for (const block of v) {
    if ("p" in block) push(block.p);
    else if ("h" in block) push(block.h);
    else if ("ul" in block) block.ul.forEach(push);
    else push(block.text);
  }
  return parts;
}

export function resolve(value: Rich, ctx: Ctx): Out[] {
  const out: Out[] = [];
  for (const node of value) {
    if (typeof node === "string") {
      out.push(node);
      continue;
    }
    switch (node.t) {
      case "fact":
        out.push(...inlineFact(node.key, ctx));
        break;
      case "confirm": {
        const v = ctx.facts.confirm[node.key];
        if (v === null) out.push(badge("confirm", node.key));
        else if (v) out.push(...resolve(node.body, ctx));
        break;
      }
      case "choice": {
        const v = ctx.facts.confirm[node.key];
        if (v === null) out.push(badge("confirm", node.key));
        else out.push(...resolve(v ? node.yes : node.no, ctx));
        break;
      }
      case "legal": {
        const v = ctx.facts.drafted[node.key];
        if (v === true) out.push(...resolve(node.draft, ctx));
        else if (v === null) out.push(...resolve(node.draft, ctx), " ", badge("legal", node.key));
        else out.push(text(v, ctx));
        break;
      }
      case "counsel": {
        const v = ctx.facts.counsel[node.key];
        out.push(v === null ? badge("counsel", node.key) : text(v, ctx));
        break;
      }
      case "launch":
        out.push(...resolve(ctx.launch.state === "open" ? node.open : node.pre, ctx));
        break;
      case "a":
        out.push({ t: "a", href: node.href, body: resolve(node.body, ctx) });
        break;
      case "b":
        out.push({ t: "b", body: resolve(node.body, ctx) });
        break;
    }
  }
  return tidy(out);
}

/** A dropped sentence must not leave a double space or a leading space behind. */
function tidy(out: Out[]): Out[] {
  const res: Out[] = [];
  for (const item of out) {
    const prev = res[res.length - 1];
    if (typeof item === "string" && typeof prev === "string") res[res.length - 1] = prev + item;
    else res.push(item);
  }
  return res
    .map((item, i) => {
      if (typeof item !== "string") return item;
      let s = item.replace(/ {2,}/g, " ");
      if (i === 0) s = s.replace(/^ +/, "");
      if (i === res.length - 1) s = s.replace(/ +$/, "");
      return s;
    })
    .filter((item) => item !== "");
}

const isBlank = (out: Out[]) => out.every((o) => typeof o === "string" && o.trim() === "");

function factBlocks(blocks: FactBlock[], ctx: Ctx): OutBlock[] {
  return blocks.map((block): OutBlock => {
    if ("p" in block) return { p: [text(block.p, ctx)] };
    if ("ul" in block) return { ul: block.ul.map((item) => [text(item, ctx)]) };
    if ("h" in block) return { h: [text(block.h, ctx)] };
    return { link: block.link, text: [text(block.text, ctx)] };
  });
}

export function resolveBlocks(blocks: Block[], ctx: Ctx): OutBlock[] {
  const out: OutBlock[] = [];
  for (const block of blocks) {
    if ("p" in block) {
      const p = resolve(block.p, ctx);
      if (!isBlank(p)) out.push({ p });
    } else if ("ul" in block || "ol" in block) {
      const items = ("ul" in block ? block.ul : block.ol).map((item) => resolve(item, ctx)).filter((item) => !isBlank(item));
      if (items.length) out.push("ul" in block ? { ul: items } : { ol: items });
    } else if ("h" in block) {
      out.push({ h: [block.h], id: block.id });
    } else if ("slot" in block) {
      const v = ctx.facts.fill[block.slot];
      if (v === null) out.push({ p: [badge("fill", block.slot)] });
      else if (Array.isArray(v)) out.push(...factBlocks(v, ctx));
      else out.push({ p: [text(v, ctx)] });
    } else {
      const v = ctx.facts.confirm[block.when];
      if (v === null) out.push({ p: [badge("confirm", block.when)] });
      else if (v) out.push(...resolveBlocks(block.blocks, ctx));
    }
  }
  return out;
}

function badgesIn(out: Out[], found: Set<string>) {
  for (const o of out) {
    if (typeof o === "string") continue;
    if (o.t === "badge") found.add(`${o.kind}:${o.key}`);
    else if (o.t === "a" || o.t === "b") badgesIn(o.body, found);
  }
}

const NODE_KINDS = new Set(["fact", "confirm", "choice", "legal", "counsel", "launch", "a", "b"]);

/**
 * Every open slot ("kind:key") anywhere inside a piece of page copy, however
 * it is nested. Walks plain objects and arrays; resolves nodes and blocks with
 * the same functions the renderer uses.
 */
export function openSlots(copy: unknown, ctx: Ctx, found = new Set<string>()): Set<string> {
  if (copy === null || typeof copy !== "object") return found;
  if (Array.isArray(copy)) {
    for (const item of copy) openSlots(item, ctx, found);
    return found;
  }
  const o = copy as Record<string, unknown>;
  if (typeof o.t === "string" && NODE_KINDS.has(o.t)) {
    badgesIn(resolve([o as unknown as Node], ctx), found);
    return found;
  }
  if ("slot" in o && typeof o.slot === "string") {
    if (ctx.facts.fill[o.slot as FillKey] === null) found.add(`fill:${o.slot}`);
    return found;
  }
  if ("when" in o && typeof o.when === "string" && Array.isArray(o.blocks)) {
    const v = ctx.facts.confirm[o.when as ConfirmKey];
    if (v === null) found.add(`confirm:${o.when}`);
    return v ? openSlots(o.blocks, ctx, found) : found;
  }
  // Launchable<T>: only the wording in use counts.
  const keys = Object.keys(o);
  if (keys.length === 2 && "pre" in o && "open" in o) {
    return openSlots(ctx.launch.state === "open" ? o.open : o.pre, ctx, found);
  }
  for (const key of keys) openSlots(o[key], ctx, found);
  return found;
}

/** Text of resolved copy with markers dropped: for meta descriptions and titles. */
export function plain(out: Out[]): string {
  return out
    .map((o) => (typeof o === "string" ? o : o.t === "value" ? o.text : o.t === "badge" ? "" : plain(o.body)))
    .join("")
    .replace(/ {2,}/g, " ")
    .trim();
}
