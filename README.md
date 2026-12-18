# sg-docs: Help Centre

The public help site for every Saravanaa Group app (RentCloud, SpaceCloud, TaskCloud, PayCloud):
guides, quick answers, release notes and a security summary. Live at **https://docs.saravanaagroup.com**.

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
