# 22 – Editor has no empty state, and the picker shows a misleading message while loading

| Field | Value |
| --- | --- |
| Status | Implemented 90e10ee |
| Priority | P1 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [44](44-share-page-missing-canvas-loads-forever.md), [50](50-dashboard-no-empty-state.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

A new canvas is an empty white box with no instructions. While block types are still loading, the picker says "No templates to choose from? Try refresh". The same text shows during normal loading and on real failures. If the canvas fails to load, nothing is shown.

### Impact

New users don't know where to start, and a normal page load looks like an error.

## Solution

### Approach

- Empty canvas: a centered hint inside the page, such as "Add your first block from the panel on the right".
- Picker: show placeholder shapes while loading, and on failure show an error with a Retry button.
- Canvas load failure: show an error message, not a blank box.

### Acceptance criteria

- [x] An empty canvas explains the next step.
- [x] Loading, empty and error states look different from each other in both the picker and the canvas.

### Implementation notes

- `canvasStatus` and `templateStatus` (`loading`/`ready`/`error`) are tracked by new `loadCanvas`/`loadTemplates` wrappers around `initMap`/`showTemplates`, which only gained an early return on missing data and a "ready" line.
- Canvas:
  - loading: `CanvasSkeleton`, pale pulsing block shapes in two columns;
  - empty: `EmptyCanvasHint`, a dashed card with "Add your first block from the panel on the right" and a short click-then-drag line, drawn as an overlay that doesn't take clicks so the drop lists stay usable;
  - error (no block map, a thrown load, or no signed-in user): `CanvasError`, "We couldn't load this canvas" with Retry, which also re-fetches the user if needed.
- Picker: loading shows four pulsing placeholders the size of real blocks (`PickerSkeleton`); error shows "Couldn't load the block types." with Retry; loaded but empty shows "No block types available".
- Refreshes after adding, editing or deleting a block keep showing the current blocks instead of flashing the skeleton.

### Verification

- Locally: a new canvas showed the empty-state card (screenshot checked).
- With 2s of network latency, both "Loading canvas" and "Loading block types" placeholders appeared before the content.
- With Supabase requests blocked in DevTools and a reload, the canvas showed "We couldn't load this canvas" and the picker "Couldn't load the block types.", each with Retry (screenshot checked). After unblocking, Retry showed the loading skeleton and then all 11 blocks and 10 samples.
- The picker's "No block types available" state needs an empty templates table, so it was checked in code only.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Implemented in one batch with docs 13, 15, 16, 20 and 22 (parallel subagents in separate worktrees), merged and verified in the browser.
