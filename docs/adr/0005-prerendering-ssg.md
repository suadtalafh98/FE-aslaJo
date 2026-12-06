# 0005 — Static prerendering (SSG) with hydration

- **Status**: Accepted
- **Date**: 2026-11-27

## Context

Sindyan is a public, content-first website. Search visibility, link previews (Open Graph) and fast first paint on modest phones matter more than anything else. A plain client-rendered SPA ships an empty `<div id="root">` and one generic `<title>`.

## Decision

Keep Vite + React Router (no framework switch) and prerender at build time:

1. `vite build` — client bundle.
2. `vite build --ssr src/app/entry-server.tsx` — server bundle using the **same route tree** (`src/app/routes.tsx`).
3. `scripts/prerender.mjs` — renders every page × locale with `createStaticHandler` + `renderToString`, writes `about.html`, `en/about.html`…, `404.html`, `sitemap.xml` (with hreflang) and `robots.txt`.

Per-page `<head>` comes from one hook, `usePageMeta()`, backed by a pure `buildHead()`. During prerender a collector captures it into the HTML; in the browser it updates tags on navigation. One source of truth, so crawlers and users always see the same tags.

The client (`main.tsx`) loads the matched lazy route modules first, then **hydrates** only when the HTML was rendered for exactly this URL (`data-prerendered-path`, no query string); otherwise it renders fresh — so `?category=…` links and host 404 fallbacks never produce hydration errors.

`StaticRouterProvider hydrate={false}` and no `ScrollRestoration`: no inline scripts, so the CSP can forbid them.

## Alternatives considered

| Option                      | Why not (for now)                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------- |
| Next.js / RR framework mode | Bigger migration; we need no server at runtime. Revisit if content becomes dynamic |
| Astro                       | Would discard the existing React design system and test setup                      |
| Client-only SPA             | Empty HTML for crawlers and social previews; slower LCP                            |

## Consequences

- Hosting is any static host. Clean-URL files (`about.html`) are served for `/about` by Netlify, Cloudflare Pages, Vercel (`cleanUrls: true`), GitHub Pages and `vite preview`.
- New page = add a lazy route, add its path to `prerenderPaths`, call `usePageMeta()` (the prerenderer fails the build if a page forgets).
- Never read `window`/`document` during render — only in effects/handlers — or prerendering breaks.
- E2E tests assert zero console errors after hydration on every page.
