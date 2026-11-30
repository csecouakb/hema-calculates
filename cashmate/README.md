# CashMate — Smart Cash Register

Free-first, offline-first PWA for quick cash-note counting, miscellaneous calculations, register entries, and cash reconciliation.

## Included
- Main notes: ৳1000, ৳500, ৳200, ৳100, ৳50, ৳20; optional MORE NOTES: ৳10 and ৳5.
- Built-in miscellaneous calculator with an on-screen keypad; no mobile keyboard needed.
- Calculator result is added to the subtotal but retained as a separate misc component.
- ADD TO REGISTER saves first; form clears only after IndexedDB confirms the save.
- NEW never saves; it asks before clearing unsaved work.
- Searchable register, automatic daily serial per device, and VOID instead of destructive delete.
- Cash-count checkpoints at any time.
- JSON backup/restore and local daily snapshot.
- Offline-first IndexedDB storage.
- Automatic online sync through the optional Cloudflare Worker + D1 backend.
- Periodic sync while the app is open, plus sync on save, app focus, and network reconnect.

## Multi-device serials
Because both devices may take entries while offline, serials are sequential per device per day and carry a short device suffix (for example 001-A1B2). This prevents two offline devices from generating the same visible serial. Record UUIDs are the permanent unique identifiers.

## Deploy
The GitHub Actions workflow `.github/workflows/cashmate-deploy.yml` deploys the Cloudflare Worker + D1 schema and publishes the PWA to Cloudflare Pages.

Before running it, add these GitHub repository Actions secrets:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CASHMATE_SYNC_TOKEN`

See [worker deployment and sync instructions](worker/README.md).

## Install
- Desktop Chrome/Edge: open the HTTPS Pages URL and choose the install icon in the address bar.
- Android Chrome: menu → Install app / Add to Home screen.
- iPhone Safari: Share → Add to Home Screen.

## Daily backup
At the end of each workday, open Register → BACKUP DOWNLOAD and save the JSON file to a bank-approved secure location. The automatic daily snapshot is local to the same device and is not a substitute for an external backup.

## Important safety and reconciliation limits
This is an auxiliary prototype, not an official bank ledger or core banking system. The current expected-cash comparison totals today's non-voided register entries; it must be extended for opening cash, authorised payouts, transfers and every other bank-approved cash movement before operational use.

Do not enter actual customer account numbers, names, or confidential banking information unless the bank's IT/security team has explicitly approved this app, its hosting, its authentication, and its data retention. Use masked/test references during development.
