---
title: Embedded signing
description: "Show the SaravCloud Sign signing page inside your own app, so the signer never leaves it."
sidebar:
  order: 15
---

Put the signing page in a frame inside your own app or site.

## 1. Allow your site

**Settings › API, MCP & webhooks › Embedded signing.** Add each site that will show the frame, one per line, like `https://app.example.com`. Tap **Save**. Only these sites may frame the signing page. Every other page refuses to be framed.

## 2. Ask for a view

When the signer is in front of your app, call:

```http
POST /api/v1/documents/{id}/signers/{signer_id}/embed
```

You get a `url` that works for 20 minutes, and only while it's that person's turn. Ask again for a new one when it ends.

```html
<iframe src="URL_FROM_THE_API" style="width:100%;height:100vh;border:0"></iframe>
```

To keep a signer out of email, set `"embedded": true` on them when you set the signers. They get no emailed link or reminders. The document page shows **Signs in your app**.

## 3. Hear the result

When they sign, decline or pass it on, the page posts a message to your window with `type: "saravcloud-sign"` and the `event`. Use it to update your screen. For the record, use the API or the signed [webhooks](/sign/how-to/api-mcp-webhooks/#webhooks).

Signer checks still apply: an access code or one-time code is asked inside the frame.
