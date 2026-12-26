# 47 – Creating a canvas happens inside a hover card

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [48](48-create-canvas-weak-follow-through.md), [50](50-dashboard-no-empty-state.md), [36](36-account-menu-hover-only.md) |
| Files | `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The main action on the dashboard, creating a canvas, is a small link-styled "create new" button. It reveals a name field and a "confirm" button in a `HoverCard` when hovered.

### Impact

The form disappears if the mouse drifts off it, it doesn't work on touch screens, and it's awkward with a keyboard. The most important action on the page looks like a minor link.

## Solution

### Approach

Use a primary "New canvas" button that opens a `Dialog` with a name field and Create/Cancel buttons. Pressing Enter submits.

### Acceptance criteria

- [ ] "New canvas" is a prominent primary button.
- [ ] It opens on click or tap, and the form stays open until it's submitted or cancelled.
- [ ] It works with the keyboard: focus moves to the name field and Enter submits.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
