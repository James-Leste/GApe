# 61 – Buttons have no vertical padding and inconsistent corners

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Visual system |
| Owner | — |
| Depends on | — |
| Related | [60](60-competing-color-systems.md), [8](8-auth-inputs-inconsistent-styling.md) |
| Files | `components/ui/button.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

In `button.tsx`, the default size is `h-fit px-4 py-0 m-0`, and `sm`/`lg` are also `h-fit`. A button's height depends on its content and has no vertical padding. The base style uses `rounded`, while `sm`/`lg` use `rounded-md`. Some pages add their own borders and widths (`w-16`, `mx-5`, `border-secondary-foreground`) to make up for this.

### Impact

Button heights vary, click targets are small (bad on touch screens), and buttons look different across pages.

## Solution

### Approach

Bring back fixed heights (sm 36px, default 40px, lg 44px), use the same corner rounding everywhere, and remove the one-off fixes from call sites.

### Acceptance criteria

- [ ] All buttons of the same size have the same height.
- [ ] Click targets are at least 36px tall.
- [ ] No per-page overrides just to make a button look normal.

### Implementation notes

_Not started._ The authentication pages currently add `h-10` locally; remove that once this is fixed.

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
