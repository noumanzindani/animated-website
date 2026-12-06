import { z } from "zod";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Shared by the client form (React Hook Form) and the server action: one
// source of truth for the rules. Messages come from the page's dictionary,
// so errors read in the visitor's language on both sides.

export const CONTACT_TOPICS = ["notify", "transfer", "account", "business", "press", "complaint", "other"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

/**
 * Where the person would send from. "Tell me when it opens" needs it, so the
 * launch email can go out country by country. Only the four sending regions
 * are named (CLAUDE.md, Countries); everything else is "elsewhere".
 */
export const CONTACT_COUNTRIES = ["us", "uk", "canada", "europe", "elsewhere"] as const;
export type ContactCountry = (typeof CONTACT_COUNTRIES)[number];

/** Topics with no message required. */
const MESSAGE_OPTIONAL: readonly ContactTopic[] = ["notify"];

export type ContactErrors = Dictionary["form"]["errors"];

/** `topics`: the topics shown on the page; anything else is rejected, on the server too. */
export function contactSchema(m: ContactErrors, topics: readonly ContactTopic[] = CONTACT_TOPICS) {
  return z
    .object({
      name: z.string().trim().min(2, m.nameRequired).max(100, m.nameTooLong),
      email: z.email(m.emailInvalid).max(200),
      topic: z.enum(CONTACT_TOPICS, { error: m.topicRequired }).refine((t) => topics.includes(t), m.topicRequired),
      country: z.union([z.enum(CONTACT_COUNTRIES), z.literal("")], { error: m.countryRequired }),
      message: z.string().trim().max(2000, m.messageTooLong),
      consent: z.boolean().refine((v) => v, m.consentRequired),
    })
    .superRefine((v, ctx) => {
      if (!MESSAGE_OPTIONAL.includes(v.topic) && v.message.length < 20)
        ctx.addIssue({ code: "custom", path: ["message"], message: m.messageTooShort });
      if (v.topic === "notify" && !v.country)
        ctx.addIssue({ code: "custom", path: ["country"], message: m.countryRequired });
    });
}

export type ContactInput = z.infer<ReturnType<typeof contactSchema>>;
export type ContactField = keyof ContactInput;

export type ContactState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: Partial<Record<ContactField, string[]>>;
      /** What was submitted, so a no-JS round trip can refill the form. */
      values: { name: string; email: string; topic: string; country: string; message: string; consent: boolean };
    }
  /** Validated on the server but NOT delivered: no provider configured yet. */
  | { status: "validated" };
