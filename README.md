# ALGORHYTHM frontend

Static GitHub Pages frontend. Apps Script is the authoritative backend and is deployed separately.

- `index.html`: document, startup elements, API configuration and versioned asset references.
- `js/bootstrap.js`: record loader and startup error handling.
- `js/app.js`: directly executable application source, including navigation, views, booking, profiles, concert, and media. No runtime string patches or decompression.
- `styles/base.css`, `styles/booking-dialog.css`, `styles/theme.css`, `styles/components.css`, `styles/refinements.css`: stylesheet cascade. Existing cascade preserved during migration; further selector deduplication requires visual regression coverage.
- `tests/regression.test.cjs`: source/asset and pure-function regression checks (`node --test tests/regression.test.cjs`).

Update asset version query strings when modifying assets. Never automatically retry a timed-out write: it may already have reached the backend. Browser E2E tests should use a staging backend and test accounts, not live member data.

- `AGENTS.md` and `DESIGN.md`: local agent instructions and design contract, including the reference-inspired information hierarchy and immutable LP/theme identity.
- `tests/mobile-layout.cjs`: Chromium/WebKit layout checks using representative non-production markup and the actual stylesheet cascade. Run `npm install --no-save --package-lock=false playwright`, `npx playwright install chromium webkit`, then `node tests/mobile-layout.cjs`.

## Refresh and startup performance

- Start the authenticated snapshot request from the bootstrap while app.js loads; consume it only once and only for the same credential and exact route payload. Responses stay in memory, never in persistent storage. Authentication and server-side authorization remain mandatory.
- Reuse the full authorized snapshot for navigation and action flags. Preserve early public album prefetch, guest home prefetch, and authenticated booking warm-up on other tabs. Keep maintenance reminders and reservation cache invalidation after mutations. The loading LP stays unchanged; no artificial minimum on ordinary refresh (explicit login transition retains its timing).
- Review all route types: home (public/private and media), booking (month bundled for authenticated restore), members/profile, regular/project teams, concert, my activities, admin and guide (shared snapshot; client rendering). Album and YouTube are independent of workspace readiness. Do not cache private member snapshots persistently or remove useful cross-tab prefetch to optimize initial load.
