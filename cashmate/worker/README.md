# CashMate offline-first sync and deployment

CashMate stores entries locally first in IndexedDB. It continues working offline. When a connection is available, it can push and pull records through a Cloudflare Worker backed by D1.

## One-time Cloudflare setup (free-tier services)

The repository includes a GitHub Actions workflow at `.github/workflows/cashmate-deploy.yml`. It creates the D1 database if needed, applies the schema, deploys the Worker, creates the Pages project if needed, and publishes the PWA.

### 1. Create a Cloudflare API token

In Cloudflare, create an API token with only the permissions needed for:
- Account: D1 Edit
- Account: Workers Scripts Edit
- Account: Cloudflare Pages Edit
- Account: Account Settings Read (if required by the dashboard/API)

Do not paste the token into chat or into the app.

### 2. Add three GitHub Actions repository secrets

Open GitHub repository Settings → Secrets and variables → Actions → New repository secret. Add:

- `CLOUDFLARE_API_TOKEN`: the Cloudflare API token from step 1.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.
- `CASHMATE_SYNC_TOKEN`: a long random secret that you create and keep private. Use the exact same value in the CashMate app's Sync Token field on each device.

Then open Actions → “Deploy CashMate Worker and PWA” → Run workflow. The workflow also runs when files under `cashmate/` change on main.

### 3. Open the deployed PWA

After a successful workflow, GitHub Actions shows the deployment logs. The PWA URL is normally `https://cashmate.pages.dev`; the Worker URL is normally `https://cashmate-sync.<your-workers-subdomain>.workers.dev`. Use the exact URLs printed by the successful deployment logs.

In the PWA, open Register → Online Sync, enter the Worker URL and the same `CASHMATE_SYNC_TOKEN`, then choose Settings Save. Repeat on the second device. Sync also runs on entry save, when the app opens or regains focus, when connectivity returns, and periodically while visible.

## Offline behaviour

- Every entry is saved to IndexedDB before the form is cleared.
- Offline entries remain local until connectivity returns.
- The app pushes local entries and cash-count checkpoints, then pulls remote records.
- Stable UUIDs prevent duplicate record IDs.
- Serial numbers are sequential per device per day and include a short device suffix. This avoids collisions when two devices both take entries while offline.
- Sync errors do not delete local records.

## Backup

At the end of each workday, open Register → BACKUP DOWNLOAD and save the JSON file to a bank-approved secure location. The app also keeps a local daily snapshot, but that snapshot is on the same device and is not a substitute for an external backup.

## Security and permitted use

The current prototype uses a shared bearer token configured in the app. A token entered into a browser can be extracted by someone with access to that device. Do not enter actual customer account numbers, names, or confidential banking information, and do not use this for live bank operations unless the bank's IT/security team explicitly approves the design and storage location. Use masked/test references during development. Production use requires proper user authentication, access controls, encryption and bank-approved retention/backups.

## Reconciliation

The current prototype compares today's non-voided register entries with the actual cash amount entered by the user. Before operational use, the expected-cash formula must also account for opening cash, authorised cash paid out, transfers, and every other bank-approved cash movement. This is an auxiliary checking tool, not a replacement for the bank's official core banking system, voucher records or cash register.
