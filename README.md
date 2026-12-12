# Ard Al-Sindyan — أرض السنديان

Website of the **Ard Al-Sindyan for Environmental Development** (أرض السنديان للتنمية البيئية) (Jordan).
Bilingual — Arabic (RTL, default) at `/`, English (LTR) at `/en` — built with React 19, TypeScript, Vite, React Router and a token-based design system on Tailwind CSS v4. Pages are **prerendered to static HTML** at build time and hydrated in the browser.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173 — contact form uses a mock API (MSW), no backend needed
```

Before deploying, set the real domain in `.env.production` (`VITE_SITE_URL`) and point `VITE_API_URL` at the contact endpoint. See `.env.example`.

## Scripts

| Command                   | What it does                                                                 |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`             | Dev server with hot reload                                                   |
| `npm run build`           | Type-check, client + server build, prerender every page, sitemap, robots.txt |
| `npm run preview`         | Serve the production build locally                                           |
| `npm run typecheck`       | TypeScript only                                                              |
| `npm run lint`            | ESLint, incl. architecture-boundary and Tailwind rules                       |
| `npm run format`          | Prettier (also sorts Tailwind classes)                                       |
| `npm test`                | Vitest (watch); `npm run test:run` runs once                                 |
| `npm run e2e`             | Playwright on desktop + mobile against the prerendered build, with axe a11y  |
| `npm run tokens:contrast` | WCAG AA contrast check of every colour token pair                            |
| `npm run storybook`       | Design-system workbench (toolbar switches Arabic/RTL ↔ English/LTR)          |
| `npm run check`           | Everything CI should run                                                     |

## Project structure

```
src/
├── app/            Entry (main.tsx), server entry (entry-server.tsx), routes, providers
│   └── layout/     Site chrome: header, mobile menu, language switch, footer
├── pages/          One file per page + its copy (ar/en); pages/components = shared page sections
├── features/
│   ├── activities/ Activity catalogue, URL-state filters, cards, home gallery
│   └── contact/    Contact schema (Zod), API call, mutation hook, form
├── shared/
│   ├── ui/         Design system — import from '@/shared/ui'
│   ├── i18n/       Locale from URL, localizePath, useCopy, Localized<T>
│   ├── seo/        usePageMeta, buildHead (title/meta/canonical/hreflang/OG), JsonLd
│   ├── assets/     Photos → AVIF/WebP/JPEG srcsets at build time (`?responsive`)
│   ├── config/     env (validated at build), site constants
│   └── lib/        api-client, cn
├── styles/         Tokens: primitives → semantic → typography; fonts
└── test/           Vitest setup, MSW mock API, renderWithProviders
scripts/            prerender.mjs (SSG), check-contrast.mjs
e2e/                Playwright tests
docs/adr/           Architecture decision records — read these first
```

### Rules (enforced by `npm run lint` / the type checker)

- Imports flow one way: `app → pages → features → shared`. Use a feature only through its `index.ts`, the design system only through `@/shared/ui`.
- Components never call `fetch` — features use `apiClient` from their `api/` folder.
- Style with semantic tokens (`bg-inverse`, `text-emphasis`), never raw colours. Use logical spacing (`ms-*`, `ps-*`, `start-*`) so RTL works.
- Every piece of copy is `satisfies Localized<…>` — a missing translation does not compile.
- Every page calls `usePageMeta()` — the prerenderer fails the build otherwise.

### Adding a page

1. Create `src/pages/<name>-page.tsx` with its `ar`/`en` copy and `usePageMeta({ title, description, path })`.
2. Add a lazy route in `src/app/routes.tsx` and the path to `prerenderPaths`.
3. Add it to `navItems` in `src/app/layout/content.ts` if it belongs in the menu.
4. Add the path to `e2e/site.spec.ts` (gets a11y, metadata and hydration checks for free).

## What's built in

- **SEO**: static HTML per page and language, unique title/description, canonical, `hreflang` (ar/en/x-default), Open Graph/Twitter cards, JSON-LD `NGO`, `sitemap.xml` with alternates, `robots.txt`, `noindex` 404.
- **Performance**: prerendered HTML, route-level code splitting, AVIF/WebP responsive images with explicit sizes (no CLS), high-priority LCP hero, lazy images below the fold, self-hosted subset fonts, zero-JS scroll animations, validation library loaded only on the contact page.
- **Accessibility** (WCAG 2.2 AA): semantic landmarks, skip link, one `h1` per page, focus moved to `<main>` on navigation, accessible mobile menu (Escape, `aria-expanded`), `aria-current` on nav and filters, labelled form fields with described errors, focus on success message, 44px targets, reduced-motion support, checked colour contrast, `lang`/`dir` per page. axe runs on every page in E2E.
- **Security**: strict CSP and security headers (`public/_headers`), no inline scripts, honeypot + rate-limit handling, shared server/client validation schema. See ADR 0006.

## Deployment

`npm run build` outputs a fully static `dist/`. Each page is its own prerendered file (`/about` → `about.html`), which also preloads that page's code chunks.

- **nginx (asla-jo.org)**: use `deploy/nginx/` — clean URLs (`$uri.html`, never a fallback to `index.html`), HTTP/2, gzip, one-year caching for `/assets/`, security headers, www → apex. Install steps are at the top of `asla-jo.org.conf`.
- Netlify and Cloudflare Pages read `dist/_headers` automatically. For Vercel set `"cleanUrls": true` and port the headers to `vercel.json`.
- Serve `404.html` for unknown paths. Keep `public/_headers` and `deploy/nginx/security-headers.conf` in step.

## Open items

- Provide the real contact API (`POST /api/contact` → `201 { id }`, `422`, `429`) — contract in `src/features/contact/model/contact-schema.ts`.
- Contact details for the footer (currently "coming soon", as in the design).
- Photos come from the Lovable prototype — confirm usage rights or replace them in `src/shared/assets/images/`.
