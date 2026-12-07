"use server";

import { z } from "zod";
import { contactSchema, type ContactState } from "@/lib/validation/contact";
import { visibleTopics } from "@/lib/contact-topics";
import { defaultLocale, getDictionary, isLocale } from "@/i18n";
import { brevoConfig, sendContactEmail, startWaitlistSignup } from "@/lib/brevo";
import { SITE_URL } from "@/lib/constants";
import { localePath } from "@/i18n/config";
import { headers } from "next/headers";
import { LIMIT, take } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

/**
 * Validates a contact submission on the server. Never trust client validation.
 *
 * Delivery goes through Brevo (src/lib/brevo.ts): the team gets an email, and
 * "Tell me when it opens" sign-ups also join the waiting list. Until Brevo is
 * configured, a valid submission returns `validated` and the UI says plainly
 * that it was not sent.
 *
 * Abuse limits (the form is public and can make Brevo email any address):
 * - 5 messages an hour per connection, and site-wide hourly ceilings (a smaller,
 *   separate one for submissions that fail the bot check).
 * - A confirmation email only when Turnstile confirmed a person (if Turnstile
 *   is set up), at most one a day per address, and a site-wide hourly ceiling.
 *   Otherwise the team still gets the request and can add the address by hand.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("company")) return brevoConfig() ? { status: "sent", topic: "other", confirm: false } : { status: "validated" };

  const text = (key: string) => String(formData.get(key) ?? "").slice(0, 4000);
  const values = {
    name: text("name"),
    email: text("email"),
    topic: text("topic"),
    country: text("country"),
    message: text("message"),
    consent: formData.get("consent") === "on",
  };
  // The form posts its page language; anything else falls back to English.
  const submitted = formData.get("locale");
  const locale = isLocale(submitted) ? submitted : defaultLocale;
  // Only the topics the page shows are accepted.
  const parsed = contactSchema(getDictionary(locale).form.errors, visibleTopics()).safeParse(values);

  if (!parsed.success) {
    return { status: "error", fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const config = brevoConfig();
  if (!config) return { status: "validated" };

  const ip = clientIp(await headers());
  if (!take(`ip:${ip ?? "unknown"}`, LIMIT.perIp)) return { status: "limited", values };
  // Check first, then charge the matching site-wide ceiling: traffic that fails
  // the check has its own smaller one and can't use up the verified visitors'.
  const human = await verifyTurnstile(text("cf-turnstile-response"), ip);
  const ceiling = human === false ? take("site:team-unverified", LIMIT.teamEmailsUnverified) : take("site:team", LIMIT.teamEmails);
  if (!ceiling) return { status: "limited", values };

  // The team reads the email in English, whatever the page language.
  const en = getDictionary("en").form;
  const data = parsed.data;
  const message = {
    ...data,
    topicLabel: en.topics[data.topic],
    countryLabel: data.country ? en.countries[data.country] : "",
    locale,
    botCheck: human === null ? "not set up" : human ? "passed" : "failed",
  };
  try {
    await sendContactEmail(config, message);
  } catch (error) {
    console.error("Contact form: email not sent.", error);
    return { status: "failed", values };
  }
  let confirm = false;
  const mayConfirm =
    data.topic === "notify" &&
    human !== false &&
    take(`address:${data.email.toLowerCase()}`, LIMIT.perAddress) &&
    take("site:confirm", LIMIT.confirmEmails);
  if (mayConfirm) {
    // The team already has the email, so a list failure is logged, not shown.
    // After confirming, the visitor lands on the home page in their language.
    const home = `${SITE_URL}${localePath(locale, "/")}`;
    confirm = await startWaitlistSignup(config, message, home).catch((error) => {
      console.error("Contact form: waiting-list confirmation not sent.", error);
      return false;
    });
  }
  return { status: "sent", topic: data.topic, confirm };
}

/**
 * The visitor's address as the host's proxy reports it: X-Real-IP, or else the
 * last X-Forwarded-For hop (added by the nearest proxy; earlier hops are
 * whatever the client sent). It can still be wrong behind an unknown proxy
 * chain, which is why the site-wide ceilings and Turnstile exist.
 */
function clientIp(h: Headers): string | undefined {
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",").at(-1);
  return ip?.trim().slice(0, 64) || undefined;
}
