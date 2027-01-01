---
title: Place fields
description: "Drag fields onto the PDF, let SaravCloud Sign suggest where they go, and copy a field to every page."
sidebar:
  order: 2
---

Pick a person under **Who signs**, then place their fields on the paper.

## Drag or tap

- **On a computer**, drag a field from the bar above the paper and drop it where it goes.
- **On a phone**, tap a field in the bar, then tap the page.

Fields snap to the line of text they sit on and line up with fields around them. Guide lines show when they do. Drag a field to move it. Tap it to change it.

## Place for me

Tap **Place for me**. SaravCloud Sign reads the PDF and shows dashed boxes where fields likely go: next to words like *Signature*, *Date*, *Initials* or *Name*, in English, Tamil, Hindi and other languages, and on blank `______` lines. It gives each box to the signer whose name or role is next to it.

- **Accept all** keeps every suggestion.
- Tap one box to keep just that one. Tap **✕** on a box to drop it.
- **Clear** drops them all.

Suggestions are never sent until you keep them. Check each one before you send.

Documents from a template, SaravCloud Rent or SaravCloud Space already have their fields, so they don't show **Place for me**.

## Copy a field to every page

Tap a field, then **Copy to every page**. Useful for initials at the foot of each page.

## From the API or an AI agent

`GET /api/v1/documents/{id}/suggested-fields` returns the suggestions. Send `place_for_me: true` when you set the signers to place them at once. AI agents use the `suggest_fields` tool.
