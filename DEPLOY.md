# Deployment (Vercel)

Production launch runbook for theerrv.com. Code-level concerns are handled in
`vercel.json`; the items below are done once in the Vercel/registrar dashboards.

## Handled in code (`vercel.json`)

- **SPA fallback** — all non-file routes rewrite to `index.html`, so deep links
  (e.g. `/about`) and refreshes don't 404.
- **Security headers** — CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`.
- **Caching** — `/assets/*` (content-hashed) served `immutable`, 1 year.
- **Redirect** — `www.theerrv.com` → `https://theerrv.com` (301).

> If you later add analytics/fonts/APIs from new origins, widen the CSP
> `script-src` / `connect-src` / `font-src` accordingly, or they'll be blocked.

## Dashboard steps (do once, before launch)

1. **Environment variables** — Project → Settings → Environment Variables, add
   for the **Production** environment:
   - `VITE_API_BASE_URL` = `https://api.theerrv.com`
   - `VITE_CONTACT_ENDPOINT` = `/v1/contact`
   Redeploy after adding (Vite inlines `VITE_*` vars at build time).

2. **Custom domain & HTTPS** — Project → Settings → Domains:
   - Add `theerrv.com` (apex) and `www.theerrv.com`.
   - Set **`theerrv.com` as primary**; Vercel auto-provisions the TLS cert and
     the `www` → apex redirect works with the rule in `vercel.json`.
   - At your registrar, point DNS as Vercel instructs (apex `A`/`ALIAS`,
     `www` `CNAME`). Verify HTTPS resolves before announcing.

3. **Uptime monitor** — In UptimeRobot / BetterStack / Pingdom, monitor
   `https://theerrv.com/health.txt` (HTTP 200, body `ok`) every 1–5 min. It's a
   tiny static file, so checks stay cheap. Alert to email/Slack.

## Pre-launch gate

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

All four must pass. Then push to the production branch (Vercel auto-deploys).
