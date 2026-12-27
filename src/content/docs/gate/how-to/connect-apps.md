---
title: Connect an app
description: How a new app connects to SaravCloud Gate. It asks by itself, a super admin approves it, and every change is emailed.
sidebar:
  order: 5
---

An app can sign people in only after a super admin lets it in.

## The app asks by itself

When a new app starts for the first time, it asks Gate to connect. Gate checks that the request really came from that app's own address. Then the app shows under **Waiting apps** in **Apps**.

1. Open **Apps** in the Gate dashboard (or **Identity › Apps** in the admin console).
2. Under **Waiting apps**, check the name and address.
3. Click **Approve** or **Decline**.

If an app already here asks with a different key, Gate asks **Yes, replace its key** before it lets the app in.

## Register an app with a code

If an app can't reach Gate, its server set-up prints a code that starts with `sgapp1.`

1. In **Apps**, click **Register app**.
2. Paste the code. Gate shows the name, address and key fingerprint.
3. Click **Register**.

The code holds only a fingerprint of the app's key, never the key itself.

## Turn an app off

Each app has **Turn off**. Gate asks first. Once an app is off, it can't sign anyone in, and people using it are signed out within a minute. Click **Turn on** to bring it back.

## Emails to super admins

Every super admin gets an email when an app:

- asks to connect,
- is approved or registered,
- gets a new key,
- is declined,
- is turned off, or
- is turned on again.

The emails about letting an app in end with a link to turn it off, in case the change wasn't expected. Every change is also in the [audit log](/gate/how-to/audit/).

Only super admins can see **Waiting apps**, **Register app** and **Turn off**.
