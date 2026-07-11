# Deployment (Vercel)

Production launch runbook for theerrv.com. Code-level concerns are handled in
`vercel.json`; the items below are done once in the Vercel/registrar dashboards.

## Handled in code (`vercel.json`)

- **SPA fallback** — all non-file routes rewrite to `index.html`, so deep links
  (e.g. `/about`) and refreshes don't 404.
- **Security headers** — CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`.
- **Caching** — `/assets/*` (content-hashed) served `immutable`, 1 year.

> The apex↔www canonical redirect is NOT in `vercel.json` — Vercel handles it
> from the Domains dashboard based on which domain you mark primary. Do not add
> a redirect rule here too, or you'll create a redirect loop.

> If you later add analytics/fonts/APIs from new origins, widen the CSP
> `script-src` / `connect-src` / `font-src` accordingly, or they'll be blocked.

## Dashboard steps (do once, before launch)

1. **Environment variables** — Project → Settings → Environment Variables, add
   for the **Production** environment:
   - `VITE_API_BASE_URL` = `https://api.theerrv.com`
   - `VITE_CONTACT_ENDPOINT` = `/v1/contact`
   - `VITE_FEATURE_PORTFOLIO_ENABLED` = `true` (set `false` to hide Portfolio)
   - `VITE_FEATURE_CAREERS_ENABLED` = `true` (set `false` to hide Careers)
   Redeploy after adding/changing (Vite inlines `VITE_*` vars at BUILD time —
   a value change does not take effect until the next deploy).

2. **Custom domain & HTTPS** — Project → Settings → Domains:
   - Add BOTH `theerrv.com` (apex) and `www.theerrv.com`.
   - Mark ONE as primary (currently `www.theerrv.com`); Vercel auto-redirects
     the other to it and provisions the TLS cert. Don't duplicate this redirect
     in `vercel.json`.
   - At your registrar, point DNS as Vercel instructs (apex `A`/`ALIAS`,
     `www` `CNAME`). Verify HTTPS resolves before announcing.

3. **Uptime monitor** — In UptimeRobot / BetterStack / Pingdom, monitor
   `https://www.theerrv.com/health.txt` (HTTP 200, body `ok`) every 1–5 min.
   It's a tiny static file, so checks stay cheap. Alert to email/Slack.

## Environment files

- `.env.production` — committed, public non-secret defaults, auto-loaded by
  Vite on `vite build`. Vercel dashboard vars override it at build time.
- `.env.example` — template; copy to `.env.local` (gitignored) for local dev.

## Scripts

```bash
npm run build:prod     # typecheck + production build (vite build --mode production)
npm run preview:prod   # serve an existing production build locally
npm run start:prod     # build:prod then serve — one-command local prod run
```

## Pre-launch gate

```bash
npm run typecheck && npm run lint && npm test && npm run build:prod
```

All four must pass. Then push to the production branch (Vercel auto-deploys).
