# 7 – Login and register pages have grammar errors and unclear messages

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P2 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | — |
| Files | `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx`, `app/authentication/actions.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

- Login says "Not account yet? sign up", with a lowercase link.
- Register says "Already have account?".
- Neither page has a subtitle explaining why to log in or sign up.
- Raw Supabase errors such as "Invalid login credentials" are shown as-is.

### Impact

The pages read as unpolished, and the error messages are vague.

## Solution

### Approach

Rewrite the copy, add a one-line description to each card, and map common Supabase errors to plain language.

### Acceptance criteria

- [x] Login: title "Log in", subtitle "Welcome back. Log in to edit and share your pages.", footer "Don't have an account? Sign up".
- [x] Register: title "Create your account", subtitle "Sign up to start building and sharing your one-page CV.", footer "Already have an account? Log in".
- [x] "Invalid login credentials" is shown as "Incorrect email or password."
- [x] "Email not confirmed" is shown as an instruction to check the inbox.

### Implementation notes

- The error mapping is `friendlyAuthError()` in `actions.ts`. Unknown messages still pass through unchanged, so nothing is hidden.

### Verification

- Browser test: wrong credentials show "Incorrect email or password."

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Rewrote copy and added error mapping.
- 2026-12-15 — Committed in `e9956b1`.
