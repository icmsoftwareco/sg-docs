---
title: File in SaravCloud Drive
description: "Connect SaravCloud Drive so each completed document's signed PDF and certificate are filed there."
sidebar:
  order: 12
---

Connect SaravCloud Drive once, and each completed document is filed there: the signed PDF and its certificate, in **SaravCloud Sign › year › document name**.

## Connect

1. In SaravCloud Drive, open **App keys**.
2. Make a key for **SaravCloud Sign** and copy it.
3. In SaravCloud Sign, go to **Settings › Connections**, paste the key and tap **Connect**. Drive checks the key first.

Owners and admins can connect, change the key or disconnect.

## On the document

When a document completes, its page shows **Filed in SaravCloud Drive** with **Open in SaravCloud Drive**.

If Drive can't be reached, SaravCloud Sign tries again a few times on its own. If it still fails, the page says why. Fix the cause, like an expired key, and tap **Retry**.

Documents completed before you connected aren't filed. Open one and tap **File in SaravCloud Drive** to file it.

## From the API or an AI agent

`GET`, `PUT` and `DELETE /api/v1/org/drive` manage the connection. `POST /api/v1/documents/{id}/drive` files or refiles one document. AI agents use `drive_connection` and `file_in_drive`.
