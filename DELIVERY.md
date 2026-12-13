# Handover — Unique Education Academy website

Everything on the site is finished. This sheet is the short version for launch day.

---

## 1. What is ready

- Nine pages: Home, Education, Immigration, Exams, Study Destinations, Language Lab, Gallery,
  Contact Us — plus About and a styled 404 page. The header carries a **More** menu; the phone tab
  bar and the footer list every page.
- A photo-led design in the blue, lime and red palette of the reference site. The home opening is
  a five-slide carousel with the headline on the left and a photograph on the right, two buttons
  under it, four hoverable photo service cards, four photographic visa cards, and the About
  section "One person, one desk" — Mr. Sandeep Sharma (Director), his remit and his four
  working principles. The nav has
  a plain hover/active underline, not a pill, and the footer opens on a "Think Global, Achieve
  More" photograph with a WhatsApp button and four round social links.
- 40 licensed photographs, self-hosted, every one credited with its author and licence. The airport photo the client rejected is gone from the project; Immigration now opens on a plane in open sky. They are
  the pictures used throughout the site — hero frames, service cards, visa routes, page banners,
  the footer band — and the Gallery still shows all of them, grouped, with the credits.
- Every page opens on its own photograph behind the blue wash; About carries the Director's
  portrait. The Director section shows the whole photograph in a 3:4 column on the left with
  his name, remit and principles on the right; until a file exists it shows initials, so the layout never
  has a broken image. Drop `sandeep.jpg` into `src/assets/team/` and it appears automatically.
- A drawn street map of the academy on the Contact page next to the real Google pin, plus a
  “before you visit” checklist.
- Your seal logo in the header, the preloader, the browser tab and the share card.
- Real contact details everywhere: `+91 72067 60024`, `+91 99919 74131`,
  `services.uniqueeducation@gmail.com`, Main Delhi–Rohtak Road, near Hanuman Mandir, Jakhauda,
  Bahadurgarh.
- Instagram and YouTube in the header (desktop), the footer and the Contact page.
- A live Google Map pinned to **28.7281773, 76.8543066** with “Get directions”.
- An enquiry form that emails the academy, with a one-tap WhatsApp fallback.
- Tested from 320px phones to 1440px desktops: no sideways scrolling, no console errors, and every
  internal link resolves. All external links (Commons sources, licence deeds, Instagram, YouTube,
  directions) were checked.

Nothing in the copy claims a founding year, a success rate or a destination-country count. Those can
be added later, once you have the numbers.

## 2. The site is live — connect the domain

The domain **uniqueeducationacademy.in** is bought. KYC is the next step, then DNS. The site is
published and working at:

**https://s-prod-cfe61f21-5e69-41dd-bbb2-806de3752dfc.freecode.page**

That address is fine for reviews and for sharing today.

**Domain status:** bought, KYC next, then the registrar’s DNS panel. When KYC clears, send the
registrar name and I will give you the two DNS records to paste (or the Cloudflare nameservers, if
you move the domain there). Pick **one** of these two routes for the site itself.

### Route A — publish from this workspace (fastest)

1. Open the workspace panel at the top right.
2. Tap **+**, choose **Publish**, then **Update site** (the site already exists).
3. Send me the link. I will check it end to end and then connect your domain.

### Route B — GitHub

Two situations, pick the one that matches.

**A. You downloaded the ZIP (no history inside).** In the unzipped folder:

```sh
git init -b main
git config user.email "services.uniqueeducation@gmail.com"
git config user.name "Unique Education Academy"
git add -A
git commit -m "Unique Education Academy website"
git remote add origin https://github.com/Nyx-0s/unique-education-academy.git
git push -u --force origin main
```

`--force` is needed because the repository already holds the older upload, and this ZIP starts a
fresh history. It replaces that history - the site files themselves are the newest build, and
Cloudflare only builds whatever is at the top of the branch.

To leave the old history untouched instead, push to a new branch and point Cloudflare at it:

```sh
git push -u origin main:release-2026
```

then Cloudflare → your project → **Settings → Build → Production branch** → `release-2026`.

If GitHub asks for a password, paste a **Personal Access Token** (GitHub → Settings → Developer
settings → Tokens (classic) → Generate new token → tick `repo`), never the account password.

**B. Deploy from GitHub to Cloudflare.**

The project is a Cloudflare Worker with static assets (`wrangler.jsonc`, `worker/index.ts`), so
the enquiry form works without extra wiring.

1. Cloudflare → **Workers & Pages → Create → Connect to Git**, pick the repository.
2. Build command `bun run build`, deploy command `bunx wrangler deploy`. Under **Build →
   Environment variables**, add `SITE_URL` = `https://uniqueeducationacademy.in` so the sitemap,
   canonical URLs and the share card carry the real domain.
3. **Settings → Variables and Secrets** → add `WEB3FORMS_KEY` (secret) so the form keeps emailing.
   `ENQUIRY_TO` is already set in `wrangler.jsonc`.
4. **Settings → Domains & Routes → Add custom domain** and enter your domain.

Every push to the production branch rebuilds and redeploys the site automatically. There is nothing
to copy by hand after the first connection.

Either route gives you HTTPS automatically.

## 3. Making the enquiry form email you (5 minutes, free)

The form can email you automatically. Everything is built; it needs one key, and the key arrives by
email. No account, no password, no card.

1. On your phone or laptop, open **web3forms.com**.
2. In the box that asks for your email, type **services.uniqueeducation@gmail.com** and submit.
3. Open the Gmail inbox (it is already logged in). Look for a mail from **Web3Forms** — subject
   something like “Your Access Key”. If you do not see it, check Spam.
4. Copy the **Access Key** from that email. It is a long string of letters and numbers.
5. Paste it into the secure card in this chat — the one titled **WEB3FORMS_KEY**. Do not paste it
   into a normal message, and do not send it by WhatsApp.
6. Tell me it is done. I publish, then open `…/api/health`. It should read
   `"mode":"web3forms"`, and a test enquiry should land in Gmail within a minute.

That is the whole fix. The free plan covers 250 enquiries a month, which is far more than the
academy will receive.

**Later, when the domain is on Cloudflare:** the same form can switch to Cloudflare Email Routing,
which has no monthly cap. Steps: Cloudflare → your domain → Email → Email Routing → Enable, add
`services.uniqueeducation@gmail.com` as a destination, click the verification link Google sends,
then Workers → Settings → Bindings → Send email → name it `EMAIL`. The Worker already prefers that
route when it exists — nothing in the code changes.

Until step 6 is finished, the form still works: it opens the written message in WhatsApp or email,
so an enquiry is never lost.

## 4. Launch checklist

- [ ] Domain KYC done and DNS pointing at the site (HTTPS padlock visible).
- [ ] All nine pages open, on desktop and on a phone.
- [ ] Photographs load on every page, and the Gallery credits open their source.
- [ ] Phone links dial, email link opens the mail app, map opens the exact pin.
- [ ] Instagram and YouTube links open the right profiles.
- [ ] `yourdomain/api/health` shows `email-routing`; one test enquiry received.
- [ ] Google Search Console: add the domain and submit `sitemap.xml`.
- [ ] Google Business Profile updated with the same address, phone and map pin.
- [ ] Share the site on Instagram and YouTube.

## 5. Keeping it current

| Change | Where |
| --- | --- |
| Phone, email, hours, address, socials, map | `src/brand.ts` — one edit updates every page |
| Programme, visa or exam copy | `src/content/*.ts` |
| New logo | replace the file in `src/assets/brand/` |
| New photos or a testimonial | send them over; the layout has room for a section |

Ask for a change and it can be made and redeployed in minutes. Prices, deadlines and new exam
notifications are the usual monthly updates.

The `github-upload/unique-education-academy/` folder (and the matching ZIP) is a snapshot taken on
delivery day. If the site is edited later and you host from GitHub, ask for a refreshed copy — the
folder is regenerated in a few seconds, and your changes are never lost because the workspace copy
stays the master.

## 6. Two small things worth confirming later

1. **Opening hours** are shown as “Mon – Sat · 9:00 to 19:00”. Tell me if Sunday should be included.
2. **The second phone number** is listed on the Contact page but not in the header. Say the word if
   it should appear in the header too.

---

Built with React, TanStack Router and a small Cloudflare Worker for the form. No database, no
tracking scripts, no third-party cookies. See `README.md` for the technical notes.
