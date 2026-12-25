# 73 – The editor's header row is wider than a narrow window

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Navigation bar / Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [21](21-block-hover-layout-shift.md), [63](63-editor-and-blocks-not-responsive.md), [70](70-editor-page-scrolls-as-a-whole.md), [76](76-scrollbar-toggle-shifts-layout.md), [77](77-canvas-width-not-two-blocks.md) |
| Files | `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

In `HeaderMenu` the row inside the header is `mx-4 gap-4 flex items-center justify-between w-full`. The logo has fixed `pl-9 pr-9` padding, and the avatar slot has `mr-8`. On `/canvas/edit/<id>` the row also holds the breadcrumb and the toolbar (Save, Print, Download PDF, Share, Preview). When the window is about 630px wide, the row's content doesn't fit: the document becomes 16px wider than the window, so a horizontal scrollbar appears across the bottom of the whole page, and the toolbar buttons cover the end of the breadcrumb ("My canv…"). Found while testing [21](21-block-hover-layout-shift.md).

### Impact

On narrow windows (split screen, small laptops) the editor page scrolls sideways, which [70](70-editor-page-scrolls-as-a-whole.md) set out to prevent, and the breadcrumb is partly hidden behind the toolbar.

## Solution

### Approach

Let the header row shrink instead of overflowing: drop the fixed logo padding and `mr-8` at small widths, let the breadcrumb truncate (`min-w-0`), and collapse the toolbar's text labels (e.g. "Download PDF") to icons below a breakpoint. Alternatively, move the toolbar into an overflow menu on narrow windows.

### Acceptance criteria

- [ ] At any window width down to 360px, the page has no horizontal scrollbar on the editor, share page, dashboard and auth pages.
- [ ] The toolbar never covers the breadcrumb; the breadcrumb truncates with "…" instead.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened while testing [21](21-block-hover-layout-shift.md): the page is 645px wide in a 629px window.
