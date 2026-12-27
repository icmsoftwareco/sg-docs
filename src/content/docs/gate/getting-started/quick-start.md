---
title: Quick start
description: Add SaravCloud Gate sign-in to your app in four steps, with any OpenID Connect library.
sidebar:
  order: 1
---

Add Gate sign-in to your app in four steps. About 15 minutes.

## 1. Add your app in Gate

Write to [info@saravanaagroup.com](mailto:info@saravanaagroup.com) with your app's name and the address people come back to after they sign in, for example `https://app.example.com/api/auth/callback/gate`. We add it the same day.

You get a **client ID** and a **client secret**. Save the secret somewhere safe: it is shown once. Your app then shows under **Applications** in the Gate dashboard.

## 2. Add three settings to your app

```bash title=".env"
GATE_ISSUER=https://gate.saravcloud.com
GATE_CLIENT_ID=your-client-id
GATE_CLIENT_SECRET=your-client-secret
```

Keep the secret on your server. Never put it in a web page or a phone app.

## 3. Send people to Gate

Gate speaks standard OpenID Connect, so any library that does OpenID works. Point it at the issuer; it finds the rest at `/.well-known/openid-configuration`.

```ts title="auth.ts"
import NextAuth from 'next-auth';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [{
    id: 'gate', name: 'SaravCloud', type: 'oidc',
    issuer: process.env.GATE_ISSUER,
    clientId: process.env.GATE_CLIENT_ID,
    clientSecret: process.env.GATE_CLIENT_SECRET,
    checks: ['pkce', 'state', 'nonce'],
    authorization: { params: { scope: 'openid profile email offline_access' } },
    client: { id_token_signed_response_alg: 'ES256' },
  }],
});
```

## 4. Try it

Open your app and tap **Sign in**. You land on the Gate sign-in page, enter your email, and come back signed in.

Want to test before you write code? Use **Test sign-in** in the Gate dashboard.

## Next

- [How sign-in works](/gate/getting-started/how-it-works/)
- [Sign people out of every app](/gate/how-to/sign-out/)
