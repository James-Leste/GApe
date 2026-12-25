# 48 – Creating a canvas accepts empty names and doesn't open the new canvas

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Dashboard |
| Owner | — |
| Depends on | [47](47-create-canvas-hidden-in-hover-card.md) |
| Related | — |
| Files | `app/user/[userId]/page.tsx`, `app/canvas/actions.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

`createNewCanvas` accepts an empty name, doesn't clear the field afterwards, and doesn't navigate anywhere. The new canvas just appears in the table.

### Impact

Users end up with unnamed canvases and stale input. After creating a canvas they still have to find it and click Edit before they can start.

## Solution

### Approach

Require a name, or default to "Untitled canvas". Disable Create while the request runs. On success, clear the form and go straight to `/canvas/edit/<id>`.

### Acceptance criteria

- [ ] Empty names are blocked or replaced with a default.
- [ ] Create shows a pending state.
- [ ] After creating, the user lands in the editor for the new canvas.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
