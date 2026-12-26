# 9 – Authentication error page is a dead end

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [5](5-auth-no-forgot-password.md) (rejected) |
| Files | `app/authentication/error/page.tsx`, `app/authentication/confirm/route.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

`/authentication/error` renders only the bare text "Sorry, something went wrong", with no styling, explanation or links.

Also, when email confirmation fails, the confirm route redirects to `/error`, a page that doesn't exist, so users see a 404 instead.

### Impact

Users who click an expired or already-used email link hit a blank page or a 404 and have no idea what to do next.

## Solution

### Approach

Render the error page inside the shared authentication layout, explain the likely cause, and offer clear next steps. Fix the confirm route to redirect to the real error page.

### Acceptance criteria

- [x] The page explains that the link may have expired or been used already.
- [x] It has a "Back to login" button and a "Go to home page" button.
- [x] The confirm route redirects failures to `/authentication/error`.

### Implementation notes

- Rewrote `error/page.tsx` as a server component using `AuthCard`.
- In `confirm/route.ts`, changed `redirect('/error')` to `redirect('/authentication/error')`.

### Verification

- Browser screenshot of `/authentication/error` shows the card with both actions.

## Log

- 2026-12-15 — Opened from UI review. Also found the broken `/error` redirect while working on it.
- 2026-12-15 — Rebuilt the page and fixed the redirect.
- 2026-12-15 — Replaced the "Reset your password" button with "Go to home page" after [5](5-auth-no-forgot-password.md) was rejected.
- 2026-12-15 — Committed in `e9956b1`.
