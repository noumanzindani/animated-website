/**
 * Cloudflare Turnstile (https://developers.cloudflare.com/turnstile/): a bot
 * check on the contact form, usually without a click.
 *
 *   TURNSTILE_SITE_KEY     public; the form shows the widget only when it is set.
 *                          Read at build time (/contact is static): redeploy after setting it.
 *   TURNSTILE_SECRET_KEY   server only; used to verify each token.
 *
 * Without both keys there is no check, and the form works as before.
 */

export function turnstileSiteKey(): string | undefined {
  return (process.env.TURNSTILE_SECRET_KEY?.trim() && process.env.TURNSTILE_SITE_KEY?.trim()) || undefined;
}

/**
 * true: Cloudflare confirmed a person. false: no token, a bad one, or no answer.
 * null: Turnstile is not set up, so nothing was checked.
 */
export async function verifyTurnstile(token: string, ip: string | undefined): Promise<boolean | null> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret || !process.env.TURNSTILE_SITE_KEY?.trim()) return null;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token.slice(0, 2048) });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error("Contact form: Turnstile check failed.", error);
    return false;
  }
}
