---
title: Check a PDF, seal and certificate
description: "Check that a PDF signed with SaravCloud Sign hasn't changed, and read its certificate page and digital seal."
sidebar:
  order: 11
---

## Check a copy

Anyone can do this, with or without an account.

1. Go to **Check a PDF** in the app, or the public check page at `/verify`.
2. Choose the PDF from the completion email.
3. **Matches: not changed** shows the document, who it's from, when it completed and who signed. Any change to the file, even one character, fails.

The file isn't uploaded. Your device works out its fingerprint (SHA-256) and we compare it with the one kept when everyone signed.

## What the signed PDF holds

- The values and signatures drawn on.
- A **Document ID** on every page.
- A **certificate page**: who signed, when, how, their IP address and device, their consent, the history and the fingerprints.
- Translation pages, when a signer read another language.
- When a seal certificate is set up, a **digital seal** over the whole file. The certificate page names who sealed it.

The fingerprint of the original and of the signed PDF are on the document page, and in the completion email.

## History you can trust

Every step is in **History** on the document page. Each step is sealed to the one before, so a changed or removed step shows. The page checks the whole chain each time it opens.
