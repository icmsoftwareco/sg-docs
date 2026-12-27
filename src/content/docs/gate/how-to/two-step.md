---
title: 2-step and backup codes
description: Ask for a second sign-in step in SaravCloud Gate, and what people do when they lose their phone.
sidebar:
  order: 1
---

A second step stops someone who has only the password.

## Ask for it

Add `acr_values=mfa` when you send people to Gate. Gate asks for a code from their authenticator app before it sends them back.

```ts
authorization: { params: { scope: 'openid profile email', acr_values: 'mfa' } },
```

## Check it

Always check the ID token too: `amr` includes `mfa` after a second step. If it doesn't, don't let them in to staff pages.

## Lost phone

Each person gets 10 backup codes when they turn on 2-step. Each code works once. They can make a new set any time in their SaravCloud account.

Lost the phone *and* the codes? Write to [info@saravanaagroup.com](mailto:info@saravanaagroup.com). We check who you are, then help you back in.
