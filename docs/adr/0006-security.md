# 0006 — Front-end security baseline

- **Status**: Accepted
- **Date**: 2026-11-27

## Context

A public static site with one form. Threats: XSS, clickjacking, spam, leaking secrets via client env vars, vulnerable dependencies.

## Decision

- **Content-Security-Policy** in `public/_headers`: everything `'self'`, no `unsafe-inline`, `frame-ancestors 'none'`, `object-src 'none'`. Made possible by: no inline scripts in `index.html`, no hydration script, self-hosted fonts, `assetsInlineLimit: 0` (no `data:` URLs), no `style` attributes in components.
- Also: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, immutable caching for hashed assets only.
- **No `dangerouslySetInnerHTML`** except `JsonLd`, which serialises our own data and escapes `<`.
- **Contact form**: one Zod schema shared by client, API call and mock server (the real server must validate again); length limits; a honeypot that silently discards bot submissions; rate-limit (429) handled with a clear message. Only whitelisted fields are sent.
- **External links** use `rel="noopener noreferrer"`.
- **Env**: `VITE_*` values are public by definition; they are validated at build time in `vite.config.ts`. No secrets in the client, ever.
- **Dependencies**: `npm audit --omit=dev` must be clean; versions are pinned in `package-lock.json`.

## Consequences

- Hosts other than Netlify/Cloudflare need the headers ported (Vercel `vercel.json`, Nginx `add_header`, CloudFront response headers policy).
- Adding analytics, maps or embeds requires an explicit CSP change, reviewed like code.
- The backend must enforce rate limiting, validation and spam protection; the client's are UX only.
