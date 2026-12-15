# 11 – After logging in, users don't return to the page they asked for

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [12](12-header-stale-after-login.md) |
| Files | `utils/supabase/middleware.ts`, `app/authentication/utils.ts`, `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

When a logged-out user opens a protected page, for example a canvas edit link, the middleware redirects them to `/authentication/login` and forgets where they were going. After logging in they always land on their profile page.

### Impact

Users opening a link to a specific canvas have to find it again by hand after logging in.

## Solution

### Approach

The middleware adds the requested path to the login URL as `?next=`. Login and register send the user there after success, and keep `next` when switching between the two pages. The path is checked so it can only point inside this site, never to another one.

### Acceptance criteria

- [x] Visiting a protected URL while logged out redirects to `/authentication/login?next=<path and query>`.
- [x] The "Sign up" and "Log in" links between the two pages keep `next`.
- [x] `next` is ignored unless it starts with a single `/` (rejects `//evil.com` and `/\evil.com`).
- [x] After a successful login, the browser navigates to `next`.

### Implementation notes

- `safeNextPath()` and `withNext()` are in `app/authentication/utils.ts`. The confirm route uses `safeNextPath()` too.
- Without `next`, login falls back to `/user/<id>`, as before. Register with an active session uses the same logic.

### Verification

- Test account `cursor@gape.com`. Logged out, opened `/canvas`. The browser was redirected to `/authentication/login?next=%2Fcanvas`.
- Logged in. The server log shows the login POST followed immediately by a request for `/canvas` carrying the new session cookie, which confirms the client navigated to `next`.
- Limitation: on the development machine, a corporate HTTP proxy stops the Edge middleware from reaching Supabase ("fetch failed"). The middleware therefore bounced `/canvas` back to login even with a valid session. This is environmental, affects every protected page locally, and isn't caused by this change. It should be rechecked on a Vercel preview, where the middleware can reach Supabase.

## Log

- 2026-12-15 — Opened while working on the login page (new finding, not in the original UI review).
- 2026-12-15 — Implemented.
- 2026-12-15 — Verified the redirect to `next` with the test account. Local landing is blocked by the proxy limitation above.
- 2026-12-15 — Committed in `e9956b1`.
