# 2 – Register page mislabels and never checks the confirm-password field

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P0 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [6](6-register-no-password-rules.md) |
| Files | `app/authentication/register/page.tsx`, `app/authentication/actions.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

The register form has two password fields, and both are labelled "Password". The second one (`confirmpassword`) is never compared with the first, either in the browser or in the `emailSignup` server action.

### Impact

A typo in the password creates an account the user can't log in to. The duplicate label also confuses users and screen readers.

## Solution

### Approach

Label the second field "Confirm password". Compare both values before submitting and show the error under the confirm field. Repeat the check in the server action, so a bypassed client check can't create a mismatched account.

### Acceptance criteria

- [x] The second field is labelled "Confirm password".
- [x] Submitting different values shows "Passwords do not match." under the confirm field, and nothing is sent to the server.
- [x] The error clears as soon as the user edits the confirm field.
- [x] `emailSignup` rejects mismatched passwords on the server.
- [x] The confirm field is marked `aria-invalid` and linked to the error text with `aria-describedby`.

### Implementation notes

- The client check lives in `handleSubmit` in `register/page.tsx`.
- The server check is `checkNewPassword()` in `actions.ts`, which also enforces the minimum length (see [6](6-register-no-password-rules.md)).

### Verification

- Browser test: entering `abcdef1` and `abcdef2` and clicking Sign up showed "Passwords do not match." with the field marked invalid, and no network request was made.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added label, client check and server check.
- 2026-12-15 — Committed in `e9956b1`.
