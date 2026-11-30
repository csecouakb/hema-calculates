# CashMate — সহজ ক্যাশ রেজিস্টার

CashMate is a small offline-first PWA for one simple job: enter each received voucher amount quickly, then see the full daily register total and print the list at the end of the day.

## Main workflow
1. Enter the number of notes for ৳1000, ৳500, ৳200, ৳100, ৳50 and ৳20.
2. Open MORE NOTES only when ৳10 or ৳5 notes are received.
3. Use the on-screen miscellaneous calculator for any extra amount; press OK to add it to the subtotal.
4. Enter an optional account/reference and voucher number.
5. Press ADD TO REGISTER. The entry is saved locally before the form clears.
6. Open Register & Summary, choose a date, and see the number of entries and total amount in Bangladeshi comma format.
7. Press PRINT DAILY REGISTER to print the complete list and total.

## Offline and data
- Works without internet after the first successful load.
- Entries are saved in this browser/device using IndexedDB.
- No account, API token, Supabase, D1 database, Worker, or online sync is required.
- Each device has its own local register. This simple version does not synchronize between devices.
- Use BACKUP DOWNLOAD at the end of each workday and keep the JSON file in a secure approved location. BACKUP RESTORE adds records from a saved backup.

## Deploy on Cloudflare Pages for free
1. Open Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git.
2. Choose repository `csecouakb/hema-calculates`.
3. Set the project name to `cashmate`.
4. Set Production branch to `main`.
5. Set Root directory (advanced) to `cashmate`.
6. Leave Build command empty.
7. Set Build output directory to `.` (the `cashmate` folder).
8. Save and Deploy.

No Cloudflare API Token or GitHub Actions secrets are needed for this Pages Git integration.

## Install
- Desktop Chrome/Edge: open the HTTPS Pages URL and choose the install icon in the address bar.
- Android Chrome: open the Pages URL → browser menu → Install app / Add to Home screen.
- iPhone Safari: Share → Add to Home Screen.

## Important
This is a personal calculation aid, not an official bank ledger or core banking system. Before any real banking use, obtain the bank's IT/security approval. Do not enter confidential customer information unless the bank explicitly approves the app and its data handling.