# SPRINT — TAQAT Hosting landing @ landing.apps.taqat.academy (hosted ON TAQAT Hosting) + /showcases

## ⛔ EXECUTE MODE — READ FIRST
STOP PLANNING. You are headless — nobody answers. Ambiguity → sensible default, implement, FLAG. NEVER stop to ask.
**Commit small and push incrementally** (a previous fleet sprint died at an output cap with 0 commits).

## Repo / context
- You are in a worktree of `AQaddora/taqat-hosting-landing` (remote `gh`), branch `feat/landing`, base `main`. Auto-merge into main of THIS repo on green is fine.
- **TAQAT Academy Hosting**: live Dokku PaaS on box `taqat-apps` (root ssh alias configured here); apps live at `https://<slug>.apps.taqat.academy`; deploy agent `/opt/taqat/deploy-agent/agent.sh` on the box (read it for exact actions: `create_app`, `set_repo`, `deploy`, …). As root: `echo '<json>' | ssh taqat-apps /opt/taqat/deploy-agent/agent.sh`. Nixpacks builder; supported stacks include Next.js.
- The academy platform is at https://taqat.academy (repo sharifnaim-pixel/taqat-academy; local checkout `~/Work/taqat-academy` — use `gh/main` for reference: hosting guide copy lives in `components/projects/workroom-hosting-tab.tsx`, design tokens in `tailwind.config.ts`/`app/globals.css`). Design language: TAQAT energy/amber, matches https://taqat.academy. Bilingual: English + Arabic (proper RTL).

## 🚧 HARD CONSTRAINTS
- On `taqat-apps`: only create/deploy the NEW dokku app `landing`; never stop/destroy/modify existing apps (`gp-*`, `term`, `taqat-website`, `gg-api`, `agribridge-api`, `talabati`), nginx config, or ssh-appssh. No secrets in this public-facing repo.
- Never touch taqat-academy branches or the prod DB schema. (Additive prod-DB row registration is handled by the sibling showroom sprint — you don't write to the DB at all.)

## Deliverable — the marketing/product landing for TAQAT Academy Hosting
A polished Next.js (App Router) site — THE front door of the hosting product, itself dogfooded on the platform:
1. **Home**: hero ("Host your project on TAQAT Academy" style, en+ar), features grid grounded in the REAL product (read the hosting tab guide copy for truth): connect a GitHub repo & deploy, auto stack detection (Laravel, Node/Express, Next.js, Nuxt, ASP.NET, React/Vue/Vite static), env editor with .env import, one-click PostgreSQL/MySQL, real in-browser terminal with TAB completion, native SSH from your laptop (port 2222), logs, deploy webhooks, custom domains ("Connect your domain" — new platform feature, list it). CTA buttons → production: TAQAT Academy (https://taqat.academy), sign in via TAQAT SSO (find the prod SSO URL in the academy checkout's auth config), Bright Gaza (prod URL — grep the academy codebase).
2. **/showcases**: gallery of published projects. Consume `GET https://taqat.academy/api/showcases` (contract: `{projects:[{project:{id,name,description,groupName},links:[{title,url,visibility,expiresAt}]}]}` — being shipped by a sibling academy sprint, may 404 for now). MUST degrade gracefully: on non-200, render a built-in static showcase list of the showroom samples (React/Next.js/Nuxt/Express/Laravel/ASP.NET at `https://<slug>-sample.apps.taqat.academy` slugs: react-sample, nextjs-sample, nuxt-sample, express-sample, laravel-sample, aspnet-sample, plus academy-guide + ai-recipes) with a note; auto-switches to live data once the endpoint exists (fetch at request time with short revalidate, no build-time freeze).
3. **/docs quickstart** (single page): the end-to-end "deploy your first app" walkthrough distilled from the in-app guide, linking the trainee guide app (`https://academy-guide.apps.taqat.academy`).
4. SEO/OG metadata, favicon/OG image (generate simple branded assets), lighthouse-sane, RTL-correct Arabic toggle.

## Deploy (dogfood)
Push to GitHub → deploy via the agent: `create_app` app=`landing`, then `deploy` with `https://github.com/AQaddora/taqat-hosting-landing` branch `main` (after your PR merges to main — merge first, then deploy). Poll async build (agent logs / `dokku ps:report landing` on the box) until `curl -s -o /dev/null -w '%{http_code}' https://landing.apps.taqat.academy` = 200. Fix-and-redeploy loop until LIVE (ensure the app binds `$PORT`; standalone Next output recommended for Nixpacks).

## Acceptance
- Repo pushed; PR merged to main of this repo; **https://landing.apps.taqat.academy returns 200** with the real site (home + /showcases + quickstart, en/ar).
- /showcases renders the fallback list today and is verified (unit test or manual fetch mock) to render live data when the endpoint answers.
- All production links resolve (curl each footer/CTA URL, expect 200/30x).
- Nothing else on the box touched.

## Final report (END only)
Live URL + http code, deploy attempts/fixes, showcases fallback proof, prod links checked, defaults + FLAGs. Then stop.
