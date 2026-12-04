import Link from "next/link";
import { Fragment } from "react";
import { SlotBadge } from "./SlotBadge";
import { resolve, type Out, type Rich } from "@/lib/rich";
import { siteCtx } from "@/lib/site-ctx";
import { localePath, type Locale } from "@/i18n";

const linkClass = "text-accent underline decoration-1 underline-offset-4 hover:decoration-2";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Resolved copy as inline elements. Server component. */
export function Inline({ out, locale }: { out: Out[]; locale: Locale }) {
  return out.map((o, i) => {
    if (typeof o === "string") return <Fragment key={i}>{o}</Fragment>;
    switch (o.t) {
      case "badge":
        return <SlotBadge key={i} kind={o.kind} slotKey={o.key} locale={locale} />;
      case "value":
        // Emails, numbers and codes keep their order inside right-to-left text.
        // An email fact is a mail link.
        if (o.neutral && EMAIL.test(o.text))
          return (
            <a key={i} href={`mailto:${o.text}`} dir="ltr" className={`inline-block ${linkClass}`}>
              {o.text}
            </a>
          );
        return o.neutral ? (
          <span key={i} dir="ltr" className="inline-block">
            {o.text}
          </span>
        ) : (
          <Fragment key={i}>{o.text}</Fragment>
        );
      case "a":
        return (
          <Link key={i} href={localePath(locale, o.href)} className={linkClass}>
            <Inline out={o.body} locale={locale} />
          </Link>
        );
      case "b":
        return (
          <strong key={i} className="font-semibold text-foreground">
            <Inline out={o.body} locale={locale} />
          </strong>
        );
    }
  });
}

/** Copy with slots (see src/lib/rich.ts), resolved against the live facts. */
export function RichText({ value, locale }: { value: Rich; locale: Locale }) {
  return <Inline out={resolve(value, siteCtx(locale))} locale={locale} />;
}
