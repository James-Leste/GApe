# 20 – Links inside blocks navigate away from the editor

| Field | Value |
| --- | --- |
| Status | Implemented 90e10ee |
| Priority | P1 |
| Area | Canvas editor / Blocks |
| Owner | — |
| Depends on | — |
| Related | [15](15-block-click-drag-conflict.md) |
| Files | `components/blocks/v2/profile/block-link.tsx`, `components/blocks/v2/profile/info-block.tsx`, `components/blocks/v2/profile/ProjectCard.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

The profile block's globe icon and the project block's link icon are normal links inside a clickable card. One click opens the edit panel and also navigates away in the same tab. `ProjectCard` passes `Heyperlink` to `next/link` even when it's empty.

### Impact

Users lose their place in the editor, and an empty link may reload the page.

## Solution

### Approach

In the editor, make block links inactive or open them in a new tab with `stopPropagation`. On the share page, open them in a new tab (`target="_blank" rel="noopener noreferrer"`). Hide the link icon when the URL is empty.

### Acceptance criteria

- [x] Clicking a link inside a block in the editor never leaves the editor.
- [x] Links on the share page open in a new tab.
- [x] Empty URLs show no link icon.

### Implementation notes

- New `components/blocks/v2/profile/block-link.tsx` (`BlockLink`): renders nothing when the URL is empty or whitespace; otherwise a plain `<a target="_blank" rel="noopener noreferrer">` with an accessible name that stops the click from reaching the block.
- The profile blocks' globe icon ("Open website") and the project blocks' link icon ("Open project link") use it. `ProjectCard` no longer uses `next/link`.
- Because the same components are used everywhere, the behaviour is the same in the editor, the picker (a link click doesn't add a block) and the share page.

### Verification

- Locally: both link types render with `target="_blank"` and `rel="noopener noreferrer"`. Clicking the project link on a canvas block (navigation cancelled by the test) opened no edit panel and left the URL unchanged; clicking the website link in a picker sample added no block.
- Setting a project block's link to a blank value through the edit panel removed its icon, while the other project blocks kept theirs.
- On the share page all three remaining links have `target="_blank"`.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Implemented in one batch with docs 13, 15, 16, 20 and 22 (parallel subagents in separate worktrees), merged and verified in the browser.
