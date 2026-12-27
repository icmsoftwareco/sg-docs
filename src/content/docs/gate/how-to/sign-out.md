---
title: Sessions and sign-out
description: How signing out works across every app with SaravCloud Gate.
sidebar:
  order: 3
---

Sign out in one app, and you're out of all of them.

## How it works

Each signed-in app checks with Gate once a minute. When the Gate session ends, the app signs the person out at its next check. So everyone is out within about a minute.

A session ends when someone:

- taps **Sign out** in any app,
- changes their password,
- is turned off by an admin, or
- is signed out from **Sessions** in the Gate dashboard.

Apps also sign people out after a quiet spell. See [Session time limits](/gate/how-to/time-limits/).

## Add sign-out to your app

Send people to Gate's sign-out address with their last ID token:

```ts
const url = new URL('/oauth/logout', process.env.GATE_ISSUER);
url.searchParams.set('id_token_hint', idToken);
url.searchParams.set('post_logout_redirect_uri', 'https://app.example.com/');
```

## Check that a session is still on

Use the refresh token: ask `/oauth/token` with `grant_type=refresh_token` once a minute. A new ID token means they're still in. An error means sign them out.

If Gate can't be reached, keep them signed in: a short outage shouldn't lock anyone out.
