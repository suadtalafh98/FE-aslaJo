# 0001 — Feature-based structure with enforced boundaries

- **Status**: Accepted
- **Date**: 2026-11-22

## Context

Grouping code by technical type (`components/`, `hooks/`, `services/`) means one feature change touches many folders and nobody owns anything. We want code that a new developer can find in minutes and that stays decoupled as the app grows.

## Decision

- `src/app` — app shell (providers, router, entry). Wiring only.
- `src/pages` — thin route components that compose features.
- `src/features/<name>` — one folder per business capability (`api/`, `components/`, `hooks/`, `model/`) with an `index.ts` public API.
- `src/shared` — reusable code with no business logic; `shared/ui` is the design system.
- `src/styles` — design tokens.

Imports only flow `app → pages → features → shared`. Other code imports a feature only through its `index.ts`, and the design system only through `@/shared/ui`. This is enforced by `eslint-plugin-boundaries` (`npm run lint`), not just documented.

## Alternatives considered

| Option                                               | Why not                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------- |
| Type-based folders                                   | Scatters each feature; no ownership.                          |
| Full Feature-Sliced Design (widgets/entities layers) | More ceremony than one team needs today; easy to adopt later. |
| Monorepo packages                                    | Single app, single team — not worth the tooling cost yet.     |

## Consequences

- Adding a feature = adding a folder; deleting one is equally clean.
- When two features need the same code, it moves to `shared/` (if generic) or a new feature — never a deep import.
- The local `eslint-resolver.cjs` must keep the `@/` alias in sync with `tsconfig.app.json`.
