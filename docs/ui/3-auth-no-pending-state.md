# 3 – Login and register forms give no feedback while submitting

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [67](67-inconsistent-action-feedback.md) |
| Files | `app/authentication/auth-card.tsx`, `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

After clicking "Login" or "Sign up", nothing changes until the server answers. The button stays enabled, and errors only appear as a toast that disappears after a few seconds.

### Impact

Users click again and submit twice. On a slow connection the page looks frozen. A disappearing toast is easy to miss, and once it's gone nothing on the form explains what went wrong.

## Solution

### Approach

Track a `pending` state per form. While it's true, disable the whole form with `<fieldset disabled>` and show a spinner with a progress label on the submit button. Show errors inline above the submit button, and keep toasts for success only.

### Acceptance criteria

- [x] While submitting, every input and the submit button are disabled, and the button shows a spinner and a label such as "Logging in…".
- [x] Errors appear inline in an element with `role="alert"` and stay until the next submit.
- [x] Unexpected exceptions show "Something went wrong. Please try again." and re-enable the form.
- [x] On success the form stays disabled while the next page loads.

### Implementation notes

- `SubmitButton` and `FormError` live in `app/authentication/auth-card.tsx`, so any future authentication form can reuse them.
- Forms now use `onSubmit` with `preventDefault` instead of `formAction`, which keeps pending and error handling in one place.
- Forms also have `method='post'`. Before the page's JavaScript loads, a submit is a plain browser form submission. Testing showed that with the default GET it put the email and password in the URL (and the server log). POST keeps credentials out of the URL.

### Verification

- Browser test: submitting wrong credentials disabled all fields, showed "Logging in…", then displayed "Incorrect email or password." inline.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added pending state, inline errors and shared submit button.
- 2026-12-15 — Added `method='post'` after seeing credentials in the URL from a submit made before the page finished loading.
- 2026-12-15 — Committed in `e9956b1`.
