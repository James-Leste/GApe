# 67 – Some actions give feedback and others give none

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Visual system / All pages |
| Owner | — |
| Depends on | — |
| Related | [3](3-auth-no-pending-state.md), [16](16-new-blocks-always-added-to-left-column.md), [23](23-editor-no-undo-or-save-status.md), [55](55-dashboard-bare-loading-error-states.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/actions.ts`, `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Creating and deleting canvases show toasts, but adding, editing, moving or deleting blocks shows nothing. Most failures in `app/canvas/actions.ts` only call `console.error`, and the caller carries on as if they had worked.

### Impact

Users can't tell whether an action succeeded, and failures go unnoticed until data is missing.

## Solution

### Approach

Agree on one convention:

- Every action that changes data shows a pending state.
- Successes get a short toast, or none for frequent actions such as moving a block, with the save status from [23](23-editor-no-undo-or-save-status.md) covering those.
- Every failure shows an error toast or inline message.

The data functions should return a result object (`{ success, message }`, as the authentication actions now do) instead of only logging errors.

### Acceptance criteria

- [ ] Every function in `app/canvas/actions.ts` reports success or failure to its caller.
- [ ] Every failure that affects the user is shown in the UI.
- [ ] Every action that changes data shows a pending state.

### Implementation notes

_Not started._ The authentication pages already follow this pattern: inline errors, a pending button, and a success toast.

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
