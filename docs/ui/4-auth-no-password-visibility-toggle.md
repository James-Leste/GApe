# 4 – Password fields have no show/hide toggle

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P2 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [2](2-register-confirm-password-not-checked.md) |
| Files | `components/ui/password-input.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Password inputs are plain `type="password"` fields, with no way to see what was typed.

### Impact

Users can't check for typos, which is especially painful on mobile keyboards and when choosing a new password. Typos then lead to failed logins or mismatched new passwords.

## Solution

### Approach

Add a reusable `PasswordInput` component that wraps the shared `Input` and adds an eye button to switch the field between hidden and visible text.

### Acceptance criteria

- [x] Every password field on login and register has a toggle button.
- [x] The button's accessible name switches between "Show password" and "Hide password".
- [x] The toggle is `type="button"`, so it never submits the form.
- [x] The toggle is disabled along with the rest of the form while submitting.

### Implementation notes

- New component: `components/ui/password-input.tsx`. Other parts of the app can reuse it.
- Password managers keep working because the `autoComplete` values (`current-password`, `new-password`) are still passed through.

### Verification

- Browser test: clicking the toggle changed its label to "Hide password" and revealed the typed value.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added `PasswordInput` and used it on all authentication forms.
- 2026-12-15 — Committed in `e9956b1`.
