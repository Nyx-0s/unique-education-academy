# Unique Education Academy — website

The official website of **Unique Education Academy**, Main Delhi–Rohtak Road, near Hanuman Mandir,
Jakhauda, Bahadurgarh, Jhajjar, Haryana.

Five public pages — Home, Education, Immigration, Exam Preparation and Contact Us — plus an About
page and a styled 404. Every enquiry from the site reaches the academy inbox, with a one-tap
WhatsApp fallback if email delivery is unavailable.

Built with Vite+, React 19, TanStack Router and a small Cloudflare Worker that handles the enquiry
form. No database and no tracking scripts.

---

## Run it locally

You need **[Bun](https://bun.sh) 1.4+** (the project pins `bun@1.4.5`).

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # type-check, build, and write dist/
bun run preview    # serve the production build
```

On the first run the contact form records enquiries to `artifacts/enquiries.log` instead of emailing
them, so you can test without configuring anything.

Live deployment: **https://s-prod-cfe61f21-5e69-41dd-bbb2-806de3752dfc.freecode.page**
(republish from the workspace panel after changes).

## Publish it

### Cloudflare Workers (recommended — the form works as-is)

The repo already contains `wrangler.jsonc` and `worker/index.ts`.

```sh
bunx wrangler login
bunx wrangler deploy
```

Then add your domain in the Cloudflare dashboard: **Workers & Pages → your worker → Settings →
Domains & Routes → Add custom domain**. Cloudflare creates the DNS record for you.

### Netlify / Vercel (static hosting)

Build command `bun run build`, output directory `dist`. Both hosts need a rewrite so deep links
work:

- Netlify — add `_redirects` with `/*  /index.html  200`
- Vercel — add a rewrite of `/(.*)` to `/index.html`

Static hosts do **not** run `worker/index.ts`, so the form falls back to the WhatsApp/email panel.
Deploy the Worker (or a small serverless function) if you want inbox delivery.

### GitHub Pages

Upload this folder, enable Pages with “GitHub Actions → static”, and set the repository to serve
`dist`. `dist/404.html` is generated automatically so `/education` and friends still load.

### Search + social metadata

Pass your domain once at build time and the canonical URLs, share images, `sitemap.xml` and the
robots `Sitemap:` line all point at it:

```sh
SITE_URL=https://yourdomain.in bun run build
```

## Change the content

| What | Where |
| --- | --- |
| Phone numbers, email, address, hours, socials, map pin | `src/brand.ts` |
| Home copy, stats, commitments, story, FAQ | `src/content/site.ts` |
| Education programmes and levels | `src/content/education.ts` |
| Visa services | `src/content/immigration.ts` |
| Exam families | `src/content/exams.ts` |
| Logo | replace `src/assets/brand/logo.webp` (any png/jpg/webp/svg in that folder is picked up) |
| Colours, type, motion | `src/styles/*.css` — `smooth.css` is loaded last and holds the motion tuning |
| Page titles and descriptions | each page’s `usePageMeta(...)` call |

The logo in the header, preloader, favicon source and share card are all derived from the seal in
`src/assets/brand/`.

## The enquiry form

`POST /api/enquiry` in `worker/index.ts` validates the fields, blocks bots with a honeypot, rate
limits per IP and then tries, in order:

1. **Cloudflare Email Routing** — `EMAIL` binding, no API key. The reliable choice once the domain
   is on Cloudflare: enable Email Routing, verify the destination inbox, then add a *Send email*
   binding to the Worker (Settings → Bindings). Set `ENQUIRY_FROM` to a sender on your zone.
2. **Resend** — if the `RESEND_API_KEY` secret exists (needs a verified sender in `ENQUIRY_FROM`).
3. **Web3Forms** — if `WEB3FORMS_KEY` exists. Free, no account: enter the inbox address at
   web3forms.com and the key arrives by email. Works without owning a domain, which makes it the
   practical choice on a `*.freecode.page` / `*.workers.dev` address.
4. **FormSubmit relay** to `ENQUIRY_TO` — no account, but FormSubmit now sits behind a bot
   challenge, so server-side relays are usually rejected with 403.
5. If every route fails, the form hands the written message to WhatsApp or email instead of
   pretending it was delivered. No enquiry is lost.

`ENQUIRY_TO` is a plain variable in `wrangler.jsonc` (public information, not a secret).

```sh
bunx wrangler secret put WEB3FORMS_KEY     # key emailed by web3forms.com
bunx wrangler secret put ENQUIRY_FROM      # e.g. "Academy <enquiries@yourdomain.in>"
bunx wrangler secret put RESEND_API_KEY    # only if you prefer Resend over the others
```

Check what the deployed Worker will use:

```sh
curl https://your-worker.workers.dev/api/health   # {"ok":true,"configured":true,"mode":"email-routing"}
```

## Project layout

```
index.html            document head, fonts, structured data
src/brand.ts          single source of truth for identity + contact details
src/content/          all written copy, separated from layout
src/pages/            one component per route
src/components/       header, footer, preloader, FAQ, shared primitives
src/styles/           base → layout → pages → finish → smooth (cascade order)
worker/index.ts       enquiry endpoint
scripts/postbuild.mjs 404.html, sitemap, canonical/social URLs
public/               favicon, share image, robots.txt, logo fallback
```

## Checks used before delivery

- All routes return 200 at 320, 390, 768, 1024, 1200 and 1440px with no horizontal overflow.
- Scrolling holds 60 fps with zero long tasks on desktop and on a 4× CPU-throttled phone viewport.
- Header, tab bar, FAQ, form validation and the WhatsApp handoff were exercised in a real browser.
- No console errors, no dead `#` links, one `<h1>` per page, every image has an `alt`.

Content note: the site deliberately makes no claims about a founding year, success rates or
destination-country counts. Add those only when the academy can verify them.
