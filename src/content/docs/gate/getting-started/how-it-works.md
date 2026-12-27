---
title: How sign-in works
description: What happens between your app and SaravCloud Gate when someone signs in.
sidebar:
  order: 2
---

Gate is the one place people sign in. Your app never sees a password.

## The short version

1. Someone taps **Sign in** in your app.
2. Your app sends them to Gate.
3. Gate asks for their email, then their password or a code. Staff apps also ask for a second step.
4. Gate sends them back with a one-time code.
5. Your server swaps the code for an ID token that says who they are.

If they are already signed in to Gate, steps 3 and 4 take no time: they go straight in.

## What your app gets

| Field | What it is |
| --- | --- |
| `sub` | Their SaravCloud account ID. Never changes. Use it to link to your own user. |
| `email`, `email_verified` | Their email, and whether they proved it. |
| `name` | Their name. |
| `phone_number` | Their phone, if they added one and you asked for `phone`. |
| `amr` | How they signed in. Includes `mfa` after a second step. |

## Endpoints

| Use | Address |
| --- | --- |
| Settings | `/.well-known/openid-configuration` |
| Sign in | `/oauth/authorize` |
| Tokens | `/oauth/token` |
| Who is this | `/oauth/userinfo` |
| Signing keys | `/oauth/jwks` |
| Sign out | `/oauth/logout` |

Gate signs tokens with ES256 and needs PKCE (S256) on every sign-in.

## Your users stay yours

Gate knows *who* someone is. Your app still decides *what* they can do: keep your own users and roles, and link each one to a Gate `sub`.
