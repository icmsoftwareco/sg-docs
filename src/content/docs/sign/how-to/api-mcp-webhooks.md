---
title: API, MCP and webhooks
description: "Connect Claude, ChatGPT or your own app to SaravCloud Sign: make an API key, add the MCP server, call the REST API and get signed webhooks."
sidebar:
  order: 14
---

Apps and AI agents use the same steps you do. By default nothing they write reaches a signer until you [slide to send](/sign/how-to/review-a-document/).

## Make an API key

1. Go to **Settings › API, MCP & webhooks**.
2. Under **API keys**, name the key after the app or agent, like *Claude* or *SaravCloud Rent*.
3. Tick **It can also change settings, the team and branding (admin)** only if it needs to.
4. Tap **Make a key** and copy it. It is shown once and can't be seen again.

One key per app or agent. To stop one, tap **Revoke**. Apps using it stop at once. Only an owner or an admin can make keys.

## Connect Claude or ChatGPT (MCP)

1. Copy the MCP server address from **Connect an AI agent (MCP)**. It ends in `/api/mcp`.
2. In Claude, ChatGPT or any MCP app, add a remote (HTTP) MCP server with that address.
3. Add the header `Authorization: Bearer` followed by your key. The settings page shows a ready example.

Ask it to list documents, write a lease from a template, check it, or ask you to review. Every step it takes shows in **History** with **via MCP**.

## REST API

Version 1, JSON, at `/api/v1`. The full description is the **OpenAPI spec** at `/api/v1/openapi.json`.

- Send your key as `Authorization: Bearer …`.
- Send `Idempotency-Key` on writes, so a retry never makes a second document.
- Up to 120 calls a minute per key.

```sh
curl https://<your SaravCloud Sign address>/api/v1/drafts \
  -H "Authorization: Bearer sgs_…" \
  -H "Idempotency-Key: lease-4b-2027" \
  -H "Content-Type: application/json" \
  -d '{"template":"residential-lease","data":{…}}'
```

## Webhooks

1. Under **Webhooks**, type your address and pick the events. None picked means every event.
2. Tap **Add** and copy the signing secret. It is shown once.
3. Check each message: the `X-Sign-Signature` header is `t=…,v1=…`, an HMAC-SHA256 of `t.body` with your secret.

Events: `ready_for_review`, `sent`, `viewed`, `signed`, `completed`, `declined`, `cancelled`, `expired`, `corrected` and `reassigned`. Failed deliveries are tried again. **Last deliveries** shows how each went.

:::tip
Treat a webhook as a nudge. Read the document back with your key before you act on it.
:::
