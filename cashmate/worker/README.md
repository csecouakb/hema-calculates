# CashMate offline-first sync

CashMate is local-first: entries are written to IndexedDB immediately. When online, the app can push and pull records through this Cloudflare Worker and D1 database.

## Important security note
This starter sync worker uses a bearer token. A token entered into a browser app can be extracted by anyone with access to that device/browser profile. Do not sync real bank customer account numbers or confidential banking information with this basic token setup. Before real operational use, add proper user authentication/Cloudflare Access, access controls, encryption policy approved by the bank, and backups.

## Create the free-tier D1 database
1. In Cloudflare dashboard, create a D1 database named `cashmate-db`.
2. Run `schema.sql` in its console.
3. Copy its database ID into `wrangler.toml`.
4. Set a long random secret as Worker secret `SYNC_TOKEN`.
5. Deploy this Worker from the `cashmate/worker` folder using Wrangler or Cloudflare dashboard.
6. In CashMate, enter the Worker URL and matching sync token in Sync Settings.

## Offline behaviour
- IndexedDB remains the primary local store.
- Entries can be created while offline.
- When online, sync sends local records and pulls remote records.
- Each record uses a stable UUID. Upserts avoid duplicate records.
- A latest-updated timestamp is used when the same record is changed on two devices. This is a simple conflict policy; review conflicts before production use.

## Deploy
Install Wrangler, authenticate with Cloudflare, then:
```bash
wrangler d1 create cashmate-db
# paste the returned database_id into wrangler.toml
wrangler d1 execute cashmate-db --remote --file=schema.sql
wrangler secret put SYNC_TOKEN
wrangler deploy
```
