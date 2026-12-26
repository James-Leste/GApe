# 80 – The page illustration on the landing and login pages is a static picture

| Field | Value |
| --- | --- |
| Status | In progress |
| Priority | P2 |
| Area | Landing page, Authentication |
| Owner | feat/interactive-page-preview |
| Depends on | — |
| Related | [56](56-landing-does-not-explain-product.md), [71](71-auth-pages-scroll-outside-header.md), [79](79-canvas-not-synced-between-devices.md) |
| Files | `components/page-preview.tsx`, `app/canvas/scripts/animate-blocks.ts` |
| Updated | 2026-12-26 |

## Problem

### Description

The landing page and the authentication pages show a small page made of placeholder blocks (`components/page-preview.tsx`). It looks like the editor but does nothing. The user wants the blocks to be draggable and to move around slowly by themselves.

### Impact

- The main feature, dragging blocks around a page, is described but not shown.

## Solution

### Approach

Build the illustration with the editor's drag library and its glide animation, so it behaves like the real editor. Every few seconds one block moves to a random place. Visitors can drag blocks at any time.

- The page keeps its size. If a move makes a column too full, another block moves to the other column to make room.
- The movement pauses while the pointer is on the page, and for five seconds after it leaves.
- The illustration stays hidden from screen readers and the tab order, so it doesn't add six stops before the login form.

### Acceptance criteria

- [x] Blocks can be dragged within and between the columns, on the landing page and the authentication pages.
- [x] Blocks move slowly by themselves.
- [x] The movement pauses while the pointer is on the illustration.
- [x] The illustration never changes size, so the content around it doesn't shift.
- [x] With "reduce motion" turned on, blocks don't move by themselves but can still be dragged.

### Implementation notes

- `page-preview.tsx` is now a client component. One move takes 2.2 seconds and starts every 3.8 seconds. It stops while the tab is hidden or the illustration is off screen.
- When the pointer arrives during a move, the move finishes at four times the speed, so there is no moving target to grab.
- `animateBlockChanges` takes an optional duration. The editor keeps its one second.
- Leftover: the first load of the landing page grows from 106 kB to 145 kB, mostly from the drag library.
- Leftover: the arrangement is not remembered after a reload.

### Verification

- Chromium 146 against the development server, on `/` and `/authentication/login`: 18 checks covered all the acceptance criteria. The largest step in one frame was 7.6px. The hover checks used real mouse movement; the drags used mouse events sent to the drag library.
- About 600 sped-up random moves gave more than 370 different layouts, and no column was ever too full.
- At 390px wide the landing page has no sideways scrolling.
- `next build` and `tsc --noEmit` pass, and ESLint and the browser console report no warnings from the change.
- **Not tested:** dragging by touch on a real phone, and other browsers.

## Log

- 2026-12-26 — Opened at the user's request and implemented on `feat/interactive-page-preview`.
