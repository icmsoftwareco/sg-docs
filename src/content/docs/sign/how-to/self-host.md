---
title: Self-host
description: "Run SaravCloud Sign on your own servers: one Docker image next to Postgres, your own sign-in, storage and email."
sidebar:
  order: 16
---

SaravCloud Sign can run on your own servers. It is one Docker image (the app and its background worker) next to Postgres.

1. Get the image and its settings file from us: email [info@saravanaagroup.com](mailto:info@saravanaagroup.com).
2. Fill in the settings. You need a database password, a long random secret and the public address of your server.
3. Start it with `docker compose up -d`. The database is set up first, then the app starts.
4. Put it behind your HTTPS proxy, like nginx or Caddy.

## What you choose

- **Sign-in:** any OpenID Connect provider your company uses.
- **Files:** on the server's disk, or any S3-compatible storage.
- **Email:** your own SMTP server.
- **AI checks:** rules only, or an AI provider of your choice.

## Upgrades and back-ups

To upgrade, build and start again. Changes to the database only ever add. Back up the database and the files. A signed PDF can always be checked against the fingerprint kept in the database.
