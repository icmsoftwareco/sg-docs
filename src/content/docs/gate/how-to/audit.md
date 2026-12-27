---
title: Audit logs and events
description: See who signed in and what changed in SaravCloud Gate, and get told when it happens.
sidebar:
  order: 6
---

Gate writes down every sign-in and every change.

## Audit logs

Open **Audit logs** in the Gate dashboard. Each row says who, what, when and from where. Search, filter by kind and dates, and export to CSV. Gate keeps the log for a year.

**Radar** sits on top of the log and shows what Gate caught: wrong passwords, wrong backup codes, new devices, and sign-ins it locked after too many tries.

## Events

Open **Events** to see the same stream as it happens: sign-ups, sign-ins, sign-outs, new passwords, 2-step turned on or off.

## Webhooks

Gate calls your server the moment something changes. Each call is signed, so you know it came from Gate.

- **Sign-out calls.** Give Gate a sign-out address for your app, and people are signed out at once instead of within a minute.
- **Company change hooks.** Hear when a company that uses your app changes its details or its people.

See both under **Webhooks** in the Gate dashboard.
