import { z } from "zod";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Shared by the client form (React Hook Form) and the server action: one
// source of truth for the rules. Messages come from the page's dictionary,
// so errors read in the visitor's language on both sides.

export const CONTACT_TOPICS = ["notify", "transfer", "account", "business", "press", "complaint", "other"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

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
      message: z.string().trim().max(2000, m.messageTooLong),
      consent: z.boolean().refine((v) => v, m.consentRequired),
    })
    .superRefine((v, ctx) => {
      if (!MESSAGE_OPTIONAL.includes(v.topic) && v.message.length < 20)
        ctx.addIssue({ code: "custom", path: ["message"], message: m.messageTooShort });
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
      values: { name: string; email: string; topic: string; message: string; consent: boolean };
    }
  /** Validated on the server but NOT delivered: no provider configured yet. */
  | { status: "validated" };
