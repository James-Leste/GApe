# 12 – Header keeps showing "Login" after the user logs in

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication / Header |
| Owner | — |
| Depends on | — |
| Related | [37](37-sign-out-reports-success-early.md), [36](36-account-menu-hover-only.md) |
| Files | `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx`, `components/ui/userInfo.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The header's user area (`components/ui/userInfo.tsx`) is a server component in the root layout. Next.js keeps the root layout across client-side navigation. After a successful login, `router.push()` changes the page but doesn't re-render the header, so it can keep showing the "Login" link until the user refreshes.

### Impact

Users who just logged in see a "Login" link and may think it failed.

## Solution

### Approach

After a successful login, or a signup that returns an active session, call `router.refresh()` right after `router.push()`. This makes Next.js re-render the server components, including the header.

### Acceptance criteria

- [x] Login and register (when a session is returned) call `router.refresh()` after navigating.
- [x] After logging in, the header shows the avatar without a page reload.

### Implementation notes

- Logout is a separate path: the `signout` server action already calls `revalidatePath('/', 'layout')`. The early "logged out" toast is tracked in [37](37-sign-out-reports-success-early.md).

### Verification

- Created the test account `cursor@gape.com` through the new register page (email confirmation is off, so a session came back). The header switched from "Login" to the avatar without a reload.
- Logged out by clearing the session cookies, then logged in with the test account. The header switched from "Login" to the avatar without a reload.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added `router.refresh()` to the authentication flows.
- 2026-12-15 — Verified with the test account after signup and after login.
- 2026-12-15 — Committed in `e9956b1`.
