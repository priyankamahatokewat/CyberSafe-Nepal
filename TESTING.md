# Testing and bug-fix report (27 December 2026)
Automated in headless Chromium, opening the files locally. Widths: 320, 390, 768, 1366 px. JavaScript syntax checked with node --check.

- PASS internal links/assets []
- PASS no horizontal overflow []
- PASS mobile menu opens
- PASS menu closes
- PASS read more
- PASS show less
- PASS theme persists
- PASS back to top
- PASS invalid storage handled
- PASS score 12/15 = 80%
- PASS restart, best kept
- PASS empty form errors
- PASS bad email rejected
- PASS valid form, honest message
- PASS no console errors []

## Fixed during testing
- Sideways scrolling on the Nepal Awareness page at 320 px (long police link). Links now wrap.

## Not tested
- Real iPhone, Android, Safari or Firefox
- The live GitHub Pages site
- A formal HTML/CSS validator
- External police links (the official site could not be opened from here)
