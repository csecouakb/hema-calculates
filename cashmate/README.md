# CashMate — Smart Cash Register

A free-first, installable PWA prototype for fast cash note counting, miscellaneous calculator, register entries, cash-count checkpoints, search and JSON backup.

## Current build
- Fast note counter: ৳1000, ৳500, ৳200, ৳100, ৳50, ৳20.
- Optional MORE NOTES: ৳10 and ৳5.
- In-app miscellaneous calculator with on-screen keypad (no phone keyboard needed).
- Calculator result is added to subtotal; it is saved as a separate misc component.
- ADD TO REGISTER saves the complete entry. Only after IndexedDB confirms success are inputs cleared.
- NEW never saves; it asks before clearing unsaved work.
- Daily serial number, searchable register, VOID audit-preserving action.
- Cash-count checkpoints with timestamps.
- JSON backup and restore.
- PWA manifest and service worker.

## Important storage limitation
This first build stores data in IndexedDB on the device where it is used. Installing it on both a computer and a phone does **not** automatically share the same records. Use JSON backup/restore to move data between devices for now.

Shared multi-device sync is the next stage and needs a protected Cloudflare D1/Worker API. Do not enter real customer account numbers or confidential banking information until the bank has approved the use and the shared-sync access controls have been configured.

## Deploy as a separate app without changing the existing root calculator
This app is in the `cashmate/` folder. Keep the existing repository root files untouched. In Cloudflare Pages, create a separate Pages project connected to this repository and set the build output directory to `cashmate` (no build command required).

## Install
- Desktop Chrome/Edge: open the HTTPS site and use the install icon in the address bar.
- Android Chrome: menu → Install app / Add to Home screen.
- iPhone Safari: Share → Add to Home Screen.

## Backup routine
At the end of each workday, open Register → BACKUP DOWNLOAD and store the JSON file in a secure location. Do not store customer-sensitive information in personal cloud storage unless explicitly permitted by the bank.

## Reconciliation note
The current screen compares today's non-voided register entries with the cash amount entered by the user. Before operational use, extend the reconciliation formula for opening cash, authorised cash paid out, transfers and any other bank-approved cash movements. This prototype is an auxiliary register, not a replacement for the bank's official system or records.
