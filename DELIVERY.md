# Handover — Unique Education Academy website

Everything on the site is finished. This sheet is the short version for launch day.

---

## 1. What is ready

- Five pages: Home, Education, Immigration, Exam Preparation, Contact Us — plus About and a styled
  404 page.
- Your gold seal logo in the header, the preloader, the browser tab and the share card.
- Real contact details everywhere: `+91 72067 60024`, `+91 99919 74131`,
  `services.uniqueeducation@gmail.com`, Main Delhi–Rohtak Road, near Hanuman Mandir, Jakhauda,
  Bahadurgarh.
- Instagram and YouTube in the header (desktop), the footer and the Contact page.
- A live Google Map pinned to **28.7281773, 76.8543066** with “Get directions”.
- An enquiry form that emails the academy, with a one-tap WhatsApp fallback.
- Tested from 320px phones to 1440px desktops: no sideways scrolling, no console errors, and
  scrolling stays at 60 fps even on a slowed-down phone.

Nothing in the copy claims a founding year, a success rate or a destination-country count. Those can
be added later, once you have the numbers.

## 2. The site is live — now the domain

The site is published and working at:

**https://s-prod-cfe61f21-5e69-41dd-bbb2-806de3752dfc.freecode.page**

That address is fine for reviews and for sharing today. A domain is still needed for a professional
link, and both steps need you at the keyboard for about ten minutes.

**Buy the domain** at any registrar (Namecheap, GoDaddy, Hostinger, Cloudflare). A `.in` or `.com`
in the academy’s name is ideal — for example `uniqueeducationacademy.in`. Avoid hyphens and numbers
if you can.

When you have it, pick **one** of these two routes.

### Route A — publish from this workspace (fastest)

1. Open the workspace panel at the top right.
2. Tap **+**, choose **Publish**, then **Publish site**.
3. Send me the link. I will check it end to end and then connect your domain.

### Route B — GitHub, then Cloudflare

1. Create a repository on GitHub (private is fine).
2. Upload the contents of the `github-upload/unique-education-academy/` folder — not the folder
   itself, the files inside it.
3. On Cloudflare: **Workers & Pages → Create → Connect to Git**, pick the repository, and accept the
   detected settings (`bun run build`, output `dist`).
4. Add the domain under **Settings → Domains & Routes → Add custom domain**. Cloudflare writes the
   DNS records for you. If your registrar is not Cloudflare, copy the two nameservers Cloudflare
   shows into the registrar’s DNS settings; it can take a few hours to take effect.

Either route gives you HTTPS automatically.

## 3. Making the enquiry form email you

The form tries mail delivery first, then falls back to a one-tap WhatsApp/email message, so an
enquiry is never lost. To get the emails, turn on Cloudflare Email Routing — it is free and needs no
password or API key:

1. Cloudflare dashboard → your domain → **Email** → **Email Routing** → Enable.
2. Add `services.uniqueeducation@gmail.com` as a destination and click the verification link Google
   sends you.
3. Cloudflare → **Workers & Pages** → your site → **Settings** → **Bindings** → **Send email**.
   Destination: `services.uniqueeducation@gmail.com`. Name the binding `EMAIL`.
4. Add a plain variable `ENQUIRY_FROM` = `Academy <website@yourdomain>`.
5. Open `yourdomain/api/health`. It should say `"mode":"email-routing"`. Then send a test enquiry.

Until step 5 is done, the form still works: it opens the written message in WhatsApp or email, so
you receive the enquiry either way.

## 4. Launch checklist

- [ ] Domain bought and pointing at the site (HTTPS padlock visible).
- [ ] Home, Education, Immigration, Exams, Contact all open, on desktop and on a phone.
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
