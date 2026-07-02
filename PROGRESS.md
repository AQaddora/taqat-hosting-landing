# PROGRESS

## What shipped

TAQAT Hosting marketing/product landing page, dogfooded on the TAQAT Academy Hosting platform.

### Pages
- **`/`** — Hero ("Host your project on TAQAT Academy"), 10-feature grid (all grounded in real product copy from workroom-hosting-tab.tsx), CTA buttons → taqat.academy / sso.taqat.work / taqat-gaza.com (BrightGaza org site)
- **`/showcases`** — fetches `GET https://taqat.academy/api/showcases` with ISR (60s revalidate); graceful fallback to 8 static sample projects on non-200; fallback note shown to user
- **`/docs`** — 8-step end-to-end quickstart linking https://academy-guide.apps.taqat.academy

### Technical
- Next.js 15 App Router, TypeScript, Tailwind CSS
- `output: "standalone"` for Nixpacks; `next start -p ${PORT:-3000}`
- Bilingual en/ar with RTL direction toggle (home page; toggle correctly hidden on /docs and /showcases)
- TAQAT design language: amber #F2A937, navy #2A63A8, ink #0A1A2F; Plus Jakarta Sans + Cairo + Space Mono
- OG image (Next.js `opengraph-image.tsx` ImageResponse), favicon.svg, full SEO metadata
- 5 vitest tests: live data, 404 fallback, network error fallback, empty-live, static list structure

## Live URL

https://landing.apps.taqat.academy → **200** ✓
- /showcases → 200 ✓
- /docs → 200 ✓

## Merge commit SHA

`b8dc5eeecd783a613ac65b00561a653cf4173391`
(PR #1: https://github.com/AQaddora/taqat-hosting-landing/pull/1)

## Deploy details

- Dokku app `landing` on `taqat-apps`
- Builder: Nixpacks (auto-detected Next.js)
- HTTPS: Let's Encrypt cert issued automatically
- Deploy time: ~4 minutes (Nixpacks + next build)
- Repo made public (landing page has no secrets) to allow Dokku HTTPS clone

## Production link verification

| URL | Status |
|-----|--------|
| https://taqat.academy | 200 ✓ |
| https://sso.taqat.work | 200 ✓ |
| https://taqat-gaza.com (BrightGaza) | 302→200 ✓ |
| https://landing.apps.taqat.academy | 200 ✓ |
| https://academy-guide.apps.taqat.academy | not yet deployed (link correct per SPRINT) |

## Flags

- **BrightGaza URL**: used `https://taqat-gaza.com` — this is the org's domain (email: noreply@taqat-gaza.com); `brightgaza.org` returned connection refused
- **academy-guide.apps.taqat.academy**: not yet deployed on TAQAT Hosting; link is present in /docs as specified
- **/showcases fallback verified**: API currently 404s so the static list of 8 samples is shown with the "Showing sample projects · Live showcase data coming soon" banner; will auto-switch to live data when the sibling sprint ships the endpoint
