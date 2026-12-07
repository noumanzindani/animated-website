/**
 * Contact-form delivery through Brevo (https://developers.brevo.com).
 * Server only: the API key never reaches the browser.
 *
 * Environment variables (Hostinger: website → environment variables, then
 * redeploy; see docs/DEPLOY.md):
 *   BREVO_API_KEY            required. Brevo → SMTP & API → API keys.
 *   BREVO_SENDER_EMAIL       required. A sender verified in Brevo (Senders, domains).
 *   CONTACT_TO_EMAIL         where messages go. Defaults to the sender address.
 *   BREVO_WAITLIST_LIST_ID   the Brevo list that "Tell me when it opens" sign-ups join.
 *   BREVO_DOI_TEMPLATE_ID    the double opt-in email template. Sign-ups join the
 *                            list only after clicking its link. Without it,
 *                            nobody is added to the list (the team email still goes).
 *
 * Without the first two the form only validates and says plainly that nothing
 * was sent.
 */

// BREVO_API_URL exists only so tests can point at a local fake; leave it unset.
const API = process.env.BREVO_API_URL || "https://api.brevo.com/v3";

export type BrevoConfig = { apiKey: string; sender: string; to: string; waitlistId: number | null; doiTemplateId: number | null };

export function brevoConfig(): BrevoConfig | null {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const sender = process.env.BREVO_SENDER_EMAIL?.trim();
  if (!apiKey || !sender) return null;
  const id = (name: string) => {
    const n = Number(process.env[name]);
    return Number.isInteger(n) && n > 0 ? n : null;
  };
  return {
    apiKey,
    sender,
    to: process.env.CONTACT_TO_EMAIL?.trim() || sender,
    waitlistId: id("BREVO_WAITLIST_LIST_ID"),
    doiTemplateId: id("BREVO_DOI_TEMPLATE_ID"),
  };
}

async function post(config: BrevoConfig, path: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "api-key": config.apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Brevo ${path} answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export type ContactMessage = {
  name: string;
  email: string;
  topic: string;
  /** The topic's English label, for the team. */
  topicLabel: string;
  /** Country code (us, uk, canada, europe, elsewhere) or "". */
  country: string;
  countryLabel: string;
  message: string;
  locale: string;
  /** Turnstile result: "passed", "failed" or "not set up". */
  botCheck: string;
};

/** Emails the team. Throws if Brevo does not accept it. */
export async function sendContactEmail(config: BrevoConfig, m: ContactMessage) {
  // Plain text only: nothing the visitor typed is ever rendered as HTML.
  const text = [
    `Name: ${m.name}`,
    `Email: ${m.email}`,
    `Topic: ${m.topicLabel}`,
    `Sends from: ${m.countryLabel || "not given"}`,
    `Page language: ${m.locale}`,
    `Bot check: ${m.botCheck}`,
    "",
    m.message || "(no message)",
  ].join("\n");
  await post(config, "/smtp/email", {
    sender: { name: "Fastrans website", email: config.sender },
    to: [{ email: config.to }],
    replyTo: { email: m.email, name: m.name.slice(0, 70) },
    subject: `${m.botCheck === "failed" ? "[Unverified] " : ""}Website: ${m.topicLabel} from ${m.name}`.replace(/\s+/g, " ").slice(0, 150),
    textContent: text,
  });
}

/**
 * Starts a "Tell me when it opens" sign-up with Brevo's double opt-in: Brevo
 * emails the address a confirmation link, and the contact joins the waiting
 * list only after clicking it. The form is public, so this stops anyone
 * signing up an address that isn't theirs, and nothing Brevo holds for an
 * existing contact is changed by the form itself.
 *
 * The page language and country go with it, so the launch email can go out
 * in the right language and country by country. LANGUAGE and COUNTRY must
 * exist as contact attributes in Brevo; if they don't, the name alone is sent.
 *
 * Returns true when the confirmation email was requested. Throws if Brevo
 * refuses both attempts.
 */
export async function startWaitlistSignup(config: BrevoConfig, m: ContactMessage, redirectionUrl: string): Promise<boolean> {
  const { waitlistId, doiTemplateId } = config;
  if (!waitlistId || !doiTemplateId) return false;
  const request = (attributes: Record<string, string>) =>
    post(config, "/contacts/doubleOptinConfirmation", {
      email: m.email,
      attributes,
      includeListIds: [waitlistId],
      templateId: doiTemplateId,
      redirectionUrl,
    });
  try {
    await request({ FIRSTNAME: m.name, LANGUAGE: m.locale, COUNTRY: m.country });
  } catch {
    await request({ FIRSTNAME: m.name });
  }
  return true;
}
