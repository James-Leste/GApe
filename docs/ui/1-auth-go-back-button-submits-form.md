# 1 – "Go back" on login and register acts as a submit button

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [3](3-auth-no-pending-state.md) |
| Files | `app/authentication/auth-card.tsx`, `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The "Go back" control is a `<Button>` inside the `<form>` with no `type="button"`, so the browser treats it as a submit button. Clicking it runs `router.push('/')`, but it can also trigger the browser's "Please fill out this field" warnings or a native form submission.

### Impact

A simple navigation control behaves unpredictably: validation popups appear when the user just wants to leave, or the form submits.

## Solution

### Approach

Make "Back to home" a real link (`next/link`) placed above the card, outside the form, so it can never submit anything.

### Acceptance criteria

- [x] "Back to home" is a link, not a button, and lives outside the `<form>`.
- [x] Clicking it with empty or filled fields goes straight to `/` with no validation popup.

### Implementation notes

- `AuthCard` in `app/authentication/auth-card.tsx` renders the link above the card, so every authentication page gets it without repeating the markup.
- The site logo in the header also links home, so the control is a convenience, not the only way out.

### Verification

- Browser snapshot shows "Back to home" as a `link` role, separate from the form controls.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Replaced with a link in the shared `AuthCard`.
- 2026-12-15 — Committed in `e9956b1`.
