# 0002 — State management by state type

- **Status**: Accepted (revised 2026-11-27 for the Sindyan website)
- **Date**: 2026-11-22

## Context

The site is mostly static content in two languages, with one interactive flow (the contact form) and one filterable list (activities). A global store would add code without solving a real problem.

## Decision

Each kind of state lives in the tool built for it:

| State                                  | Home                                                      |
| -------------------------------------- | --------------------------------------------------------- |
| Language                               | The URL (`/…` Arabic, `/en/…` English) — `useLocale()`    |
| Activity filter                        | URL search param `?category=…` — `useCategoryFilter()`    |
| Contact form inputs & validation       | React Hook Form + the shared Zod schema                   |
| Sending a message (pending/error/done) | TanStack Query `useMutation` (`useSendContactMessage`)    |
| Mobile menu open/closed                | `useState` in the header                                  |
| Page `<head>` (title, meta, hreflang)  | Derived from page props by `usePageMeta()` — never stored |

There is no global client store. Page copy is static data colocated with each page, typed with `Localized<T>`.

All network access goes through `shared/lib/api-client.ts`, which validates responses with Zod.

## Alternatives considered

| Option                 | Why not                                                                     |
| ---------------------- | --------------------------------------------------------------------------- |
| Redux / Zustand        | Nothing global and frequently changing to store                             |
| i18n library (i18next) | Two locales, static copy: typed objects give compile-time completeness free |
| Filter in `useState`   | Not shareable, lost on reload, invisible to crawlers                        |

## Consequences

- Every view (language × page × filter) is a URL: shareable, bookmarkable, prerenderable.
- When activities move to a CMS/API, add `features/activities/api/` with a query hook; components already consume the `Activity` shape.
