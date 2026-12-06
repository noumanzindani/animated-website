"use server";

import { z } from "zod";
import { contactSchema, type ContactState } from "@/lib/validation/contact";
import { visibleTopics } from "@/lib/contact-topics";
import { defaultLocale, getDictionary, isLocale } from "@/i18n";

/**
 * Validates a contact submission on the server. Never trust client validation.
 *
 * TODO: deliver the message. No email or CRM provider is configured yet, so a
 * valid submission returns `validated` and the UI says plainly that it was
 * not sent. Add the provider call where marked below.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("company")) return { status: "validated" };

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

  // ── Delivery goes here (e.g. Resend, a CRM API). Use parsed.data. ──

  return { status: "validated" };
}
