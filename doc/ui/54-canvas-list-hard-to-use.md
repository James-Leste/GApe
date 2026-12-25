# 54 – Canvas list is hard to use

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [34](34-icon-buttons-unlabeled.md), [49](49-canvas-delete-no-confirmation.md), [46](46-social-share-options-broken.md) |
| Files | `app/user/[userId]/canvas-list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

- Each row's actions are unlabeled icons.
- The canvas name can't be clicked to open the canvas.
- There are no thumbnails.
- The list's Share icon opens the preview page, while the header's identical Share icon opens a share menu.

### Impact

Users have to guess at actions, and the same icon does two different things in two places. Telling canvases apart by name and date alone is hard.

## Solution

### Approach

Make the canvas name, or the whole row or card, open the editor. Give the actions labels or tooltips: "Edit", "View", and a share menu that matches the header's. Consider a card grid with small previews instead of a table.

### Acceptance criteria

- [ ] Clicking a canvas name opens it in the editor.
- [ ] Each action has a label or tooltip, and the same icon means the same thing everywhere.
- [ ] Optional: thumbnails.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
