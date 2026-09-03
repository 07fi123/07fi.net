# 07fi.net

Personal site for Austin Geisert. Preact + Vite, hosted on Cloudflare Pages.

- Canonical: https://07fi.net
- Pages hostname: https://07fi-net.pages.dev

Deploys are the **Cloudflare Pages GitHub integration** (this repo). Not GitHub Actions. `wrangler.toml` only documents the Pages project name (`07fi-net`); do not run `wrangler deploy` unless you mean to.

## Scripts

These match `package.json`:

```bash
npm install

# Vite dev server (default http://localhost:5173)
npm run dev

# production build → dist/
npm run build

# locally preview the production build
npm run preview
```

There is no `npm run serve` or `npm run test` script.

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- `public/_redirects` is a **path-based** SPA fallback (`/* /index.html 200`). It does **not** implement host-based www→apex and will not fix a www 522.
- `public/_headers` sets security headers that should not break the SPA (no CSP).

## Stack

Preact, preact-router, MDX (`@mdx-js/rollup` + `@mdx-js/preact`), Sass modules.
