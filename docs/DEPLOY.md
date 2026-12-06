# Deploying to cPanel shared hosting ("Setup Node.js App")

The site runs as a small Node.js server (Next.js `output: "standalone"`). cPanel's
**Setup Node.js App** (Phusion Passenger) starts it and serves it on the domain.
Node.js **20.9 or newer** is required (Next.js 16).

## 1. Build the package (on the developer machine)

```bash
npm ci
SITE_URL=https://fastransfs.com npm run build     # the domain is baked into canonical URLs, share cards, sitemap
```

Then assemble one folder, `fastrans-app/`:

| Copy from | To |
|---|---|
| `.next/standalone/*` | `fastrans-app/` (contains `server.js`, `package.json`, a trimmed `node_modules`) |
| `.next/static` | `fastrans-app/.next/static` |
| `public` | `fastrans-app/public` |

**Image library for Linux.** The build machine is Windows, so `node_modules/@img` only holds
`sharp-win32-x64`. Install the Linux binaries in a scratch folder and copy them in, then
remove the Windows one:

```bash
npm install --os=linux --cpu=x64 --libc=glibc sharp@<version in node_modules/sharp>
# copy node_modules/@img/sharp-linux-x64 and sharp-libvips-linux-x64 into fastrans-app/node_modules/@img/
```

Zip the *contents* of `fastrans-app/` with forward-slash paths (Windows: `tar -a -cf fastrans-app.zip -C fastrans-app server.js package.json .next node_modules public src`).
PowerShell's `Compress-Archive` writes backslashes, which Linux extracts as odd file names.

Check before uploading: `PORT=3100 node server.js` inside the folder, then open the pages.

## 2. Upload and start (cPanel)

1. **File Manager** → home folder (not `public_html`) → **+ Folder** `fastrans-app` → open it →
   **Upload** `fastrans-app.zip` → right-click → **Extract** → delete the zip.
   Make sure **Settings → Show Hidden Files** is on, and check that `.next` is there.
2. **Setup Node.js App** → **Create Application**:
   - Node.js version: **22.x** (or the newest 20.x/22.x offered, at least 20.9)
   - Application mode: **Production**
   - Application root: `fastrans-app`
   - Application URL: `fastransfs.com` (leave the path empty)
   - Application startup file: `server.js`
   - Environment variables: `SITE_URL` = `https://fastransfs.com`, `NODE_ENV` = `production`
   - **Create**, then **Start App** (or **Restart**).
3. **Do not click "Run NPM Install".** The package already contains exactly the
   `node_modules` the server needs, including the Linux image library; npm install would
   replace them with the full development list.
4. The domain must point at this hosting account, with SSL on (**SSL/TLS Status → Run AutoSSL**).
   cPanel writes an `.htaccess` into `public_html` that hands the domain to the Node app:
   leave it there.

## 3. Check it

Open https://fastransfs.com, https://fastransfs.com/ar and https://fastransfs.com/contact.
If you see an error page, read `fastrans-app/stderr.log` in File Manager.

## Update later

Build a new package (step 1), upload and extract it over `fastrans-app` (overwrite),
then **Setup Node.js App → Restart**.

## Roll back

Keep every zip you upload. To go back: extract the previous zip over `fastrans-app`
and **Restart**. To take the site down entirely: **Setup Node.js App → Stop App**.

## Known limits

- **The contact form does not send messages yet.** It validates and shows a confirmation,
  but no email or CRM provider is connected (`src/lib/contact-actions.ts`). Connect one
  before relying on it.
- Every page is still a draft ("To be confirmed" markers), so all pages are `noindex` and
  the sitemap is empty until the facts in `src/data/facts.ts` are filled in.
- Shared hosts limit memory per process; the server typically needs about 150–300 MB.
