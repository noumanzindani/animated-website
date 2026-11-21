import { z } from "zod";

// Shared by the client form (React Hook Form) and the server action:
// one source of truth for validation rules and messages.

export const CONTACT_TOPICS = [
  { value: "early-access", label: "Early access" },
  { value: "business", label: "Fastrans for Business" },
  { value: "press", label: "Press" },
  { value: "other", label: "Something else" },
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z.email("Please enter a valid email address.").max(200),
  topic: z.enum(CONTACT_TOPICS.map((t) => t.value) as [string, ...string[]], {
    error: "Please choose a topic.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(2000, "Please keep your message under 2,000 characters."),
  consent: z.boolean().refine((v) => v, "Please agree so we can reply to you."),
});

export type ContactInput = z.infer<typeof contactSchema>;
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
