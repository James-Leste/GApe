# 37 – Sign out reports success before it finishes

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Header |
| Owner | — |
| Depends on | — |
| Related | [12](12-header-stale-after-login.md), [36](36-account-menu-hover-only.md) |
| Files | `components/ui/account-menu.tsx`, `app/authentication/actions.ts`, `components/ui/asyncButton.tsx` (deleted) |
| Updated | 2026-12-15 |

## Problem

### Description

`AsyncButton` shows "User has successfully logged out." right away, then calls `signout()` without waiting for it and immediately calls `router.push('/')`. The server action also redirects to `/` and refreshes the layout, so two navigations compete.

### Impact

Users are told they're logged out even when sign-out fails. The two competing navigations can make the header briefly show the wrong state.

## Solution

### Approach

Wait for sign-out to finish (or call it from a `<form action={signout}>`), show a pending state on the button, and let the server action's redirect handle navigation. Show the success message after the redirect, for example via a query parameter, or skip it entirely.

### Acceptance criteria

- [x] The success message appears only after sign-out has actually finished.
- [x] Only one navigation happens.
- [x] Afterwards the header shows "Login" without a manual refresh.

### Implementation notes

- `signout()` no longer redirects. It returns `{ success: true }` after `revalidatePath('/', 'layout')`, or `{ success: false, message }` when Supabase fails.
- The "Sign out" menu item waits for the action. Meanwhile the menu stays open and the item reads "Signing out…" with a spinner. On success it shows "You have been signed out." and calls `router.push('/')` plus `router.refresh()`. On failure it shows an error toast and the user stays signed in.
- Removed `AsyncButton`, which had no other users.

### Verification

- Dev server, test account, on a share page: after clicking "Sign out" the item showed "Signing out…". Then the URL changed once to `/`, the toast "You have been signed out." appeared, and the header showed "Login" without a manual refresh.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Made sign-out wait for the server action before reporting success and navigating. Committed in 6b5d3dd.
