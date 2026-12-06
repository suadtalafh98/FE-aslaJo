# 0003 — Styling with Tailwind v4 and design tokens

- **Status**: Accepted (revised 2026-11-27 for the Sindyan brand)
- **Date**: 2026-11-22

## Context

We need consistent, accessible styling in Arabic (RTL) and English (LTR), matching the Sindyan identity (oak: forest, olive, sage, sand, ivory).

## Decision

Tokens in three layers, all in `src/styles/`:

1. **primitives.css** — raw palette (`forest-700`, `sage-300`…), fonts, radius, shadows, motion (`@theme`). Tailwind's default colours are cleared, so only our palette exists.
2. **semantic.css** — meaning (`--primary`, `--emphasis`, `--inverse`, `--deep`, `--muted-foreground`…), exposed as utilities (`bg-inverse`, `text-emphasis`).
3. **typography.css** — a named, fluid (`clamp`) type scale: `display`, `heading`, `subheading`, `title`, `lead`, `body`, `label`, `caption`, `eyebrow`.

Rules:

- Components use only semantic utilities, never primitives or hex values.
- Layout uses logical properties only (`ms-*`, `ps-*`, `start-*`, `text-start`), so RTL/LTR mirror automatically. Directional icons carry `data-directional` and flip in LTR.
- **No letter-spacing on Arabic** (it breaks joined letters): tracking tokens are 0 by default and set only under `:root:lang(en)`.
- The font stack switches on `lang`: IBM Plex Sans Arabic first for Arabic, Manrope first for English. Fonts are self-hosted (`@fontsource`), only needed weights, `font-display: swap`, subset by `unicode-range`.
- Scroll reveal is a CSS scroll-driven animation (`reveal` utility): zero JS, disabled under `prefers-reduced-motion`, and content is always visible without support.
- `cn()` (tailwind-merge) is configured with the custom type scale — keep it in sync.

The site has **one light brand theme**; dark sections use the `inverse`/`deep` roles. Dark mode and the demo `acme` brand were removed (see Consequences).

## Consequences

- `npm run tokens:contrast` (part of `npm run check`) computes WCAG contrast for every semantic pair and fails below AA. Run it after any token change.
- Adding dark mode later is a token change: add a `.dark` block in `semantic.css`, extend the contrast script, re-add a theme toggle.
- `eslint-plugin-better-tailwindcss` rejects classes that don't exist in our theme; `prettier-plugin-tailwindcss` sorts classes.
