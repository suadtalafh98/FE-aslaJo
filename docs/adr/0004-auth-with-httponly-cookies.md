# 0004 — Session auth with httpOnly cookies

- **Status**: Superseded — the Sindyan website has no sign-in (2026-11-27). Kept for reference if member accounts are added.
- **Date**: 2026-11-22

## Context

Tokens kept in `localStorage` can be stolen by any XSS bug.

## Decision

The backend sets an `httpOnly; Secure; SameSite=Lax` session cookie. The client never sees a token; `apiClient` sends `credentials: 'include'`.

API contract used by `features/auth`:

| Endpoint                | Response                                                  |
| ----------------------- | --------------------------------------------------------- |
| `GET /api/auth/session` | `200 { user: User \| null }`                              |
| `POST /api/auth/login`  | `200 { user }` + `Set-Cookie`, or `401 { code, message }` |
| `POST /api/auth/logout` | `200 null` / `204`, clears the cookie                     |

Routes are protected once, by the `<RequireAuth>` layout route. This is a UX guard; the API must authorise every request itself.

## Consequences

- If the API is on another origin, it must send CORS headers with `Access-Control-Allow-Credentials: true` and the backend needs CSRF protection for state-changing requests.
- The MSW mock (`src/test/mocks/handlers.ts`) imitates this contract with a non-httpOnly cookie, for development only.
