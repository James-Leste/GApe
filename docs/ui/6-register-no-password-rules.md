# 6 – Register page doesn't state password requirements

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P2 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [2](2-register-confirm-password-not-checked.md) |
| Files | `app/authentication/utils.ts`, `app/authentication/register/page.tsx`, `app/authentication/actions.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

The register form doesn't say what a valid password is. Users only find out after submitting, when Supabase returns a raw error message in a toast.

### Impact

Users have to guess and resubmit, and the error vanishes before they've read it.

## Solution

### Approach

Define the minimum length once and use it for the hint text, the browser's `minLength` check and the server check.

### Acceptance criteria

- [x] A hint under the password field says "At least 6 characters." and is linked to the input with `aria-describedby`.
- [x] The browser blocks shorter passwords before submitting (`minLength`).
- [x] The server action rejects shorter passwords with a readable message.

### Implementation notes

- `MIN_PASSWORD_LENGTH = 6` lives in `app/authentication/utils.ts`. Six is Supabase's default minimum. **If the project's Supabase password policy changes (Auth → Policies), update this constant to match.**

### Verification

- Browser snapshot shows the hint text on register.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added shared rule, hint and checks.
- 2026-12-15 — Committed in `e9956b1`.
