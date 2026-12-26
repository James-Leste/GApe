# 44 – Share page loads forever for missing or private canvases

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Share page |
| Owner | — |
| Depends on | — |
| Related | [22](22-editor-missing-empty-and-loading-states.md) |
| Files | `app/canvas/share/share_list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The share page shows loading placeholders whenever no columns have loaded. If the canvas doesn't exist, was deleted, or can't be read (database permissions or a network error), the placeholders stay forever.

### Impact

Visitors with a broken or old link wait indefinitely and never find out the CV isn't available.

## Solution

### Approach

Track loading, loaded, not-found and error states separately. Render a "This page isn't available" message for missing canvases, preferably as a real 404 page, and an error message with Retry for failures.

### Acceptance criteria

- [ ] A missing canvas shows a "not found" message within a normal loading time.
- [ ] Load errors show a message and a Retry action.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
