---
title: Connect an AI assistant
description: "Ask Claude, ChatGPT or another AI assistant about your SaravCloud SiteOps jobs, photos and bills."
sidebar:
  order: 6
---

**Settings → Connect an AI assistant.**

## Claude or ChatGPT

1. Copy the MCP address.
2. In your AI app, add a custom connector with it.
3. Sign in with your SaravCloud account, pick the company and choose what it may do.

Ask, for example: “Which jobs got bills this week?”

## Other AI apps

1. Under **Or use a token**, name it and tap **Make a token**.
2. Copy the token. It is shown once.
3. In your AI app, add a remote MCP server with the address and the header `Authorization: Bearer` and the token.

The assistant reads jobs, photos and bills. It never replies to workers, changes a job or deletes anything.

Every question it asks shows in **Settings → Activity** as “AI assistant”.
