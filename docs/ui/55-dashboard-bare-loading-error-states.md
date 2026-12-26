# 55 – Dashboard loading and error states are bare text

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [22](22-editor-missing-empty-and-loading-states.md), [67](67-inconsistent-action-feedback.md) |
| Files | `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

While loading, the dashboard renders only `<div>Loading...</div>`. On failure it renders `<div>Error: {message}</div>` with the raw message, no styling and no next step.

### Impact

The page flashes unstyled text, and errors leave users stuck.

## Solution

### Approach

Show placeholder shapes for the header and list while loading. Show a styled error card with a plain-language message and a Retry button.

### Acceptance criteria

- [ ] Loading shows placeholder shapes that match the final layout.
- [ ] Errors show a clear message and a Retry action.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
