---
title: Connect other apps
description: "Connect SaravCloud Rent to an AI assistant, online rent payments with Stripe or Razorpay, SaravCloud SiteOps and SaravCloud Drive."
sidebar:
  order: 13
---

Each connection is in **Settings**. Owners only.

## AI assistant

1. **Settings → Connect an AI assistant.** Copy the MCP address.
2. In Claude or ChatGPT, add a custom connector with it.
3. Sign in with your SaravCloud account, pick the business and choose what it may do.

Ask, for example: “Who is late with rent this month?” AI apps without a sign-in step use a token: **Or use a token**. Phone numbers stay hidden unless you turn on **Show tenants' phone numbers**.

## Online payments

Tenants pay rent in SaravCloud Home, straight into your own account, and the payment confirms by itself.

1. **Settings → Online payments.** Pick Stripe or Razorpay.
2. Make a key in their dashboard and paste it. Tap **Test the keys and save**.
3. Add the webhook address shown on the page in their dashboard, then paste the signing secret.

Start in test mode: only one test tenant sees **Pay online**.

## SaravCloud SiteOps

Field workers' photos, bills, notes and enquiries come straight in.

1. **Settings → SaravCloud SiteOps → Get a connection code.** It works once, for 30 minutes.
2. In SaravCloud SiteOps, open **Connections**, paste it under SaravCloud Rent and tap **Connect**.

Your open work orders then show up for your workers.

## SaravCloud Drive

1. In SaravCloud Drive, make an app key.
2. **Settings → Documents.** Paste it under **SaravCloud Drive app key**.

**Papers to ask for** on the same page sets the papers new tenants upload with their details, up to 8.
