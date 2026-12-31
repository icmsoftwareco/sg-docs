# sg-docs: Help Centre

The public help site for every Saravanaa Group app (SaravCloud Rent, SaravCloud Space, SaravCloud Tasks, SaravCloud Pay, SaravCloud SiteOps,
SaravCloud Drive, SaravCloud Mail, SaravCloud Sign, SaravCloud Gate):
guides, quick answers, release notes and a security summary. Live at **https://docs.saravcloud.com**.

Built with [Astro Starlight](https://starlight.astro.build). Every push to `main` publishes the site (about 2 minutes).

> **This repo and site are public.** Never add runbooks, server names or addresses, keys, customer data or internal
> notes. Those stay in each product's private repo.

## Add or change a page

Pages are Markdown files in `src/content/docs/<product>/`:

| Folder | Menu section |
| --- | --- |
| `getting-started/` | Getting started |
| `how-to/` | How-to guides |
| `faq.md` | Quick answers |
| `release-notes.md` | Release notes (copy the public lines from the product's CHANGELOG) |

Each page starts with a title, and optionally its place in the menu:

```md
---
title: Record a payment
sidebar:
  order: 2
---
```

Small fix: open the file on GitHub, press the pencil, save. Tamil pages go in `src/content/docs/ta/` with the same
path; until one exists, the English page shows with a "not translated yet" note.

## Run it on your computer

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # checks every page and builds the search index
```

## Where things are

- `astro.config.mjs`: site name, languages and the left menu
- `src/styles/brand.css`: navy and gold colours
- `src/components/Footer.astro`: the brand footer (product cards, links, ©)
- `public/logos/`: product logos

## Search engines (SEO)

Already done for every page, nothing to remember:

- **Title:** `Page – Product Help | Saravanaa Group` (set in `src/routeData.ts`), so the product and group names are in
  every search result.
- **Description:** the `description:` line at the top of each page is the grey text under the link in Google. Write
  one for every new page: one sentence, under 160 characters, naming the product and what the page helps with.
- **Sitemap** (`/sitemap-index.xml`) and `robots.txt` are made by the build.
- **Share picture:** `public/og.png` (1200×630) shows when a link is pasted into WhatsApp, LinkedIn or Facebook.
- **Structured data:** Saravanaa Group as the organisation, and SaravCloud Rent, SaravCloud Space, SaravCloud Tasks and SaravCloud Pay as its
  apps, so Google can connect the names.
- **Tamil:** a Tamil page that is still the English text tells Google to use the English page, so nothing counts as
  a copy. Once translated, it is listed in its own right.

After the site is live, add it to [Google Search Console](https://search.google.com/search-console) as a domain
property and submit `https://docs.saravcloud.com/sitemap-index.xml`.
