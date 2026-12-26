# 50 – Dashboard shows nothing when the user has no canvases

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [47](47-create-canvas-hidden-in-hover-card.md), [22](22-editor-missing-empty-and-loading-states.md) |
| Files | `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

`CanvasList` only renders when `canvases.length > 0`. A new user sees the "Your Canvases" heading with nothing under it except the small "create new" link.

### Impact

New users, who most need guidance, get an empty page and no clear first step.

## Solution

### Approach

Add an empty state: an illustration or icon, the text "You don't have any canvases yet", and a prominent "Create your first canvas" button.

### Acceptance criteria

- [ ] With zero canvases, the dashboard shows a friendly message and a create button.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
