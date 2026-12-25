# 5 – No way to recover a forgotten password

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [9](9-auth-error-page-dead-end.md) |
| Files | — |
| Updated | 2026-12-15 |

## Problem

### Description

The login page has no "Forgot password?" link, and the app has no reset flow.

### Impact

A user who forgets their password is locked out of their canvases for good.

## Solution

### Approach

Proposed: use Supabase's built-in password recovery (`resetPasswordForEmail`, a link back through `/authentication/confirm`, then `updateUser({ password })` on an update-password page).

### Acceptance criteria

- Not applicable. The project owner rejected this item.

### Implementation notes

A prototype (a forgot-password page, an update-password page, two server actions, and a `code` branch in the confirm route) was built during the login round. It was removed before commit `e9956b1` and never shipped. Don't implement this unless the owner reopens the doc.

### Verification

Not applicable.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Prototype built, then removed.
- 2026-12-15 — Rejected by the project owner.
