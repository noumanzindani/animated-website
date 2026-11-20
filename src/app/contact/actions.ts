"use server";

import { z } from "zod";
import { contactSchema, type ContactState } from "@/lib/validation/contact";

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

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    message: formData.get("message"),
    consent: formData.get("consent") === "on",
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  // ── Delivery goes here (e.g. Resend, a CRM API). Use parsed.data. ──

  return { status: "validated" };
}
