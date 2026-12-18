# Alex Project Website — Test Report

Date: 2026-12-18 (Asia/Tehran)

## Automated unit tests

Command: `npm test`

Result: **10 passed, 0 failed**

Covered:

- English and Persian locale key parity
- RTL/LTR direction metadata
- Safe language normalization
- Eight-service catalog and honest capability classifications
- Separate personal/client/collaboration portfolio categories
- Required project presence and verified Automantion Alex repository URL
- Skills/interests coverage without proficiency percentages
- Inquiry validation, consent, honeypot/timing spam checks
- Complete inquiry brief generation
- Terminal command allowlist and rejection of shell-like input
- Privacy scan for email-like, phone-like, and secret-like values
- SEO/accessibility/form/terminal HTML hooks

## Production build

Command: `npm run build`

Result: **Passed**. `dist/` contains the static site, locales, data, styles, scripts, favicon, Open Graph image, manifest, robots.txt, sitemap.xml, and custom 404.

## Browser QA

Environment: Chromium against the local production build.

Result: **11 bilingual-version checks passed, 0 failed** in the 2026-12-18 evening rerun after removing Turkish. An earlier 27-check run had also passed after fixing horizontal overflow from the marquee/honeypot.

Verified:

- Desktop hero, 8 services, and 8 personal projects render
- No horizontal overflow on desktop or mobile
- Persian switches to RTL and persists
- Only English and Persian language buttons are present
- No Turkish language content is rendered
- Unsupported language values fall back to English in unit tests
- Light theme switches and persists
- Service filters work
- Project filters work
- Client-work and collaboration empty states work
- Terminal `whoami` works and shell-like commands are rejected
- Inquiry validation errors appear
- Valid inquiry brief is generated; copy/download become enabled
- Mobile navigation opens, closes after selection, and Persian mobile RTL has no overflow
- Custom 404 returns HTTP 404 with branded content

Screenshots were captured during local QA and delivered with the source archive. They are not committed as binary files in the initial repository snapshot.

## Known external limitations during local QA

- Google Fonts and the GitHub API could not be reached from the isolated QA browser (`ERR_TUNNEL_CONNECTION_FAILED`), so screenshots use fallback fonts and the site correctly displayed verified GitHub fallback statistics. This also verified the graceful API failure state.
- `https://biazhe.ir` did not resolve from the verification browser. ZHE is therefore presented without unsupported ownership/role claims.
- At the time of this local report, GitHub deployment had not run yet. Repository creation, Pages enablement, workflow execution, live URL verification, workflow URL, and commit SHA were pending authorization.
