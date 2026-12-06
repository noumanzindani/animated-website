"use server";

import { z } from "zod";
import { contactSchema, type ContactState } from "@/lib/validation/contact";
import { visibleTopics } from "@/lib/contact-topics";
import { defaultLocale, getDictionary, isLocale } from "@/i18n";
import { addToWaitlist, brevoConfig, sendContactEmail } from "@/lib/brevo";

/**
 * Validates a contact submission on the server. Never trust client validation.
 *
 * Delivery goes through Brevo (src/lib/brevo.ts): the team gets an email, and
 * "Tell me when it opens" sign-ups also join the waiting list. Until Brevo is
 * configured, a valid submission returns `validated` and the UI says plainly
 * that it was not sent.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("company")) return brevoConfig() ? { status: "sent", topic: "other" } : { status: "validated" };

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

  // The team reads the email in English, whatever the page language.
  const en = getDictionary("en").form;
  const data = parsed.data;
  const message = {
    ...data,
    topicLabel: en.topics[data.topic],
    countryLabel: data.country ? en.countries[data.country] : "",
    locale,
  };
  try {
    await sendContactEmail(config, message);
  } catch (error) {
    console.error("Contact form: email not sent.", error);
    return { status: "failed", values };
  }
  if (data.topic === "notify") {
    // The team already has the email; a list failure is logged, not shown.
    await addToWaitlist(config, message).catch((error) => console.error("Contact form: not added to the waiting list.", error));
  }
  return { status: "sent", topic: data.topic };
}
