# ALGORHYTHM coding and design instructions

- Read DESIGN.md and README.md before changing the frontend. DESIGN.md and existing theme tokens are the local source of truth; external design references are inspiration, not replacement styles.
- Preserve Steel Blue, the existing light/dark and semantic palettes, LP artwork, multicolor loading LP, tonearm/stylus geometry, record animation, album archive and music behavior. Do not change the original creator credit (Geon K.).
- Preserve permissions, routes, data semantics, booking and maintenance operations, and all existing member/admin controls. No new production data or network mutations during testing.
- Use shared CSS tokens and scoped rules; modify canonical rules rather than adding competing overrides wherever possible. Reduce unnecessary nested boxes; make mobile lists content-height and preserve all information.
- Update changed asset versions in index.html. Run node scripts/check-design.mjs, node --test tests/regression.test.cjs and node tests/mobile-layout.cjs (Playwright Chromium/WebKit installed). Inspect both languages/themes at 375/768/1440px and long/empty states. Report any unverified checks explicitly.
