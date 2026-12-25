# 63 – Editor and blocks don't work on smaller screens

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Canvas editor / Blocks / Share page |
| Owner | — |
| Depends on | [13](13-editor-no-page-boundary.md) |
| Related | [10](10-auth-pages-not-responsive.md), [70](70-editor-page-scrolls-as-a-whole.md), [73](73-editor-header-overflows-narrow-window.md), [77](77-canvas-width-not-two-blocks.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/share/share_list.tsx`, `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The editor canvas is at least 768px wide (`min-w-[48rem]`), with the block picker beside it. Blocks are fixed at 384px, and the share page has a fixed 812px banner. Below about 1100px the layout overflows sideways.

### Impact

The editor is unusable on tablets and phones, and the share page, which recruiters often open on a phone, needs sideways scrolling.

## Solution

### Approach

- Share page: scale the fixed sheet to fit the screen width (CSS `transform: scale`), so the layout stays exactly as printed.
- Editor: scale the sheet to the available width, and on small screens turn the picker into a bottom sheet or drawer. Editing on phones can stay basic, but nothing should overflow.

### Acceptance criteria

- [ ] The share page shows the whole CV without sideways scrolling at 375px wide.
- [ ] The editor has no horizontal overflow at 768px, and the picker is still reachable.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review. The authentication part was split out into [10](10-auth-pages-not-responsive.md).
