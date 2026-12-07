# Deploying to Hostinger (Node.js Web App, GitHub auto-deploy)

The live site is https://fastransfs.com, hosted as a **Node.js Web App** on Hostinger's
Business Web Hosting plan. Hostinger pulls the GitHub repository, builds it on its own
servers and runs the Next.js server. Every push to `master` deploys automatically.

## How it is set up

hPanel → **Websites** → **Add website** → **Node.js Web App** → import from GitHub, with
these build settings:

| Setting | Value |
|---|---|
| Repository | `noumanzindani/animated-website` |
| Branch | `master` |
| Framework | Next.js |
| Node.js version | **22.x** (Next.js 16 needs 20.9 or newer) |
| Domain | `fastransfs.com` |
| Environment variable | `SITE_URL` = `https://fastransfs.com` (no trailing slash) |

`SITE_URL` is read **at build time**: it is baked into canonical URLs, language alternates,
share cards, the sitemap and robots.txt. If it is missing, they point at
`https://fastrans.example`. After changing it, redeploy.

SSL comes from Hostinger and is on for both `fastransfs.com` and `www.fastransfs.com`.

## Update the site

1. Work on a branch, run `npm run build` and the tests locally (`npm run test:e2e`).
2. Merge into `master` and push. Hostinger runs `npm install` and `npm run build`, then
   restarts the app. It takes a few minutes. The build log is in hPanel, on the
   website's deployment page; read it there if a deploy fails.
3. Open https://fastransfs.com, `/ar` and `/contact` to check.

## Roll back

Revert the bad commit on `master` and push (`git revert <commit>` then `git push`).
Hostinger deploys the reverted code like any other push. Don't force-push `master`.

## Things specific to this host

- **Process limit during the build.** The shared plan caps how many processes an account
  may run. Turbopack's default runs the Tailwind CSS loader in a pool of child processes,
  which failed there with "node process exited before we could connect to it".
  `next.config.ts` sets `experimental.turbopackPluginRuntimeStrategy: "workerThreads"`
  to run it in threads instead. Keep it.
- **Bot protection.** Hostinger's CDN answers automated browsers (Lighthouse, Playwright,
  headless Chrome) with HTTP 403, so performance audits can't run against the live URL
  from a script. Run Lighthouse against a local production build
  (`npm run build && npm run start`) or use the browser's own DevTools on the live site.
- **Security headers** (HSTS, nosniff, frame protection, referrer and permissions policy,
  a CSP without script rules) are set in `next.config.ts` `headers()`, so they ship with
  the app rather than the host. The CDN adds its own `upgrade-insecure-requests` CSP;
  browsers apply both.
- **Memory.** The server needs roughly 150–300 MB; the plan's limits are shared across
  all sites on the account.

## Contact form email (Brevo)

The contact form sends through Brevo (`src/lib/brevo.ts`):
- Every message is emailed to the team. The visitor's address is the reply-to.
- "Tell me when it opens" sign-ups get a confirmation email from Brevo (double opt-in).
  They join the waiting list only after clicking its link, so nobody can sign up an
  address that isn't theirs. Their page language and country go with them, so the single
  launch email can go out in English or Arabic, country by country. After confirming,
  they land on the home page in their language.

Until the variables below are set, the form only validates and says plainly that nothing
was sent.

1. **Verify the domain.** In Brevo, go to **Senders, domains & dedicated IPs** →
   **Domains**, add `fastransfs.com`, and add the DNS records Brevo shows (DKIM, DMARC)
   in hPanel → **DNS**. Then add the sender `info@fastransfs.com` under **Senders**.
2. **Create the waiting list.** Go to **Contacts** → **Lists**, create a list named
   "Waiting list" and note its ID number.
3. **Add the contact attributes.** Go to **Contacts** → **Settings** → **Contact
   attributes** and add two text attributes, `LANGUAGE` and `COUNTRY`. Without them,
   sign-ups are still added, but with the name only.
4. **Create the confirmation email.** Brevo's double opt-in needs a template that
   contains its confirmation link. Brevo's help centre has the steps; search for
   "double opt-in template". Note the template's ID.
   **Don't put the contact's name (or any other field the visitor typed) in this
   template.** The form is public: anyone can enter someone else's address, and a
   name like "Visit spam.example" would then go out in an email from your domain.
   Keep it to fixed wording plus the confirmation link.
5. **Create an API key.** Go to **SMTP & API** → **API keys** and create one.
5a. **Set up the bot check (Cloudflare Turnstile, free).** In a Cloudflare account, go to
   **Turnstile** → **Add widget**, name it "Fastrans contact", add the hostnames
   `fastransfs.com` and `www.fastransfs.com`, and choose **Managed** mode. Note the
   **site key** and the **secret key**. You don't need to move the domain to Cloudflare.
6. **Set the environment variables** in hPanel, then **redeploy**. The contact page reads
   them at build time to decide whether to show the "not connected yet" note.

   | Variable | Value |
   |---|---|
   | `BREVO_API_KEY` | the key from step 5 (secret: never commit it) |
   | `BREVO_SENDER_EMAIL` | `info@fastransfs.com` (the verified sender) |
   | `CONTACT_TO_EMAIL` | the inbox that receives messages (defaults to the sender) |
   | `BREVO_WAITLIST_LIST_ID` | the list ID from step 2 |
   | `BREVO_DOI_TEMPLATE_ID` | the template ID from step 4. Without it, nobody joins the list. |
   | `TURNSTILE_SITE_KEY` | the site key from step 5a (public) |
   | `TURNSTILE_SECRET_KEY` | the secret key from step 5a (secret: never commit it) |
7. **Test the live form.** Send one message on `/contact` and one "Tell me when it opens"
   with your own address. Check that the message arrives, that the confirmation email
   arrives, and that after you click its link the contact appears in the list. Then set
   `decision.contactDelivers` to `true` in `src/data/facts.ts`, so pages may promise
   "we will write to you".

If Brevo rejects a message, the visitor is told it was not sent and the form stays
filled in. The error is written to the app's log in hPanel.

**Abuse limits** (`src/lib/rate-limit.ts`, `src/lib/turnstile.ts`). The form can make
Brevo email any address, so:
- One connection can send 5 messages an hour; the whole site, 100 (plus at most 30 that
  failed the bot check, counted separately so they can't crowd out real visitors).
- A confirmation email goes out only if Turnstile confirmed a person (once it is set
  up), at most once a day to the same address, and at most 50 an hour site-wide.
- When no confirmation is sent (no JavaScript, failed check, or a limit), the team
  email still arrives, so you can add the person by hand. A failed check puts
  "[Unverified]" in the subject, and every email has a "Bot check:" line.
The counts live in the app's memory and reset when it restarts.

## Known limits

- Every page is still a draft ("To be confirmed" markers), so all pages are `noindex` and
  the sitemap is empty until the facts in `src/data/facts.ts` are filled in.
