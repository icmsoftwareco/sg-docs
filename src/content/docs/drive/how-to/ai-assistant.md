---
title: Connect an AI assistant
description: "Connect Claude, ChatGPT or another AI assistant to SaravCloud Drive so it can find your files. It reads only."
sidebar:
  order: 6
---

An AI assistant can find files for you: “Find last month's lease PDFs.” It reads file names, folders, sizes and history. It can't open, share, move or delete files.

## Claude or ChatGPT

1. Open **Connect an AI assistant**.
2. Copy the **MCP address**.
3. In your AI app, add a custom connector with that address.
4. Sign in with your SaravCloud account and pick the business.

To open a file, the assistant gives you its link. You open it in SaravCloud Drive.

## Other AI apps

1. Tap **Make a token**. Copy it now: it is shown once.
2. Add a remote MCP server with the MCP address and the header `Authorization: Bearer` with the token.

Claude Code users can copy the ready-made **Claude Code line** instead.

A token works for one business and lasts 30 days at most. It stops at once if you leave the business.

:::tip
Every question the assistant asks shows in **Activity** as AI assistant. Tap **See and turn off your AI assistants** to stop a Claude or ChatGPT connection.
:::
