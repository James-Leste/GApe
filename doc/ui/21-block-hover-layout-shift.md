# 21 – Hovering a block makes its content jump

| Field | Value |
| --- | --- |
| Status | Implemented 65cd3f6 |
| Priority | P2 |
| Area | Blocks |
| Owner | — |
| Depends on | — |
| Related | [15](15-block-click-drag-conflict.md), [73](73-editor-header-overflows-narrow-window.md) |
| Files | `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Every block uses `border` normally and `hover:border-2` on hover. The extra pixel of border pushes the content inward.

### Impact

Content jumps 1px each time the mouse crosses a block, which looks jittery.

## Solution

### Approach

Keep the border width constant and change only its color, or draw the hover outline with `ring`/`outline` or a box-shadow, which don't affect layout.

### Acceptance criteria

- [x] Hovering a block doesn't move its content.
- [x] The hover style is the same on all block types.

### Implementation notes

- In all 10 blocks (`info-block.tsx`, `ExperienceCard.tsx`, `EducationCard.tsx`, `ProjectCard.tsx`, `PublicationCard.tsx`, large and medium), `hover:border-2 hover:shadow-md hover:border-customeBorder` became `hover:border-customeBorder hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-customeBorder`.
- The border stays 1px and only changes color; the inset 1px ring in the same color makes it look 2px wide as before. A ring is a box-shadow, so it takes no layout space. It is inset so the blocks' scrolling wrappers on the canvas can't clip it.
- Found a separate problem while testing: the editor's header row is wider than a narrow window. Opened [73](73-editor-header-overflows-narrow-window.md).

### Verification

- Locally (dev server, test account, through a relay for Supabase because of the corporate proxy): on a test canvas, recorded the size of every block and the position and size of every element inside it, for the 10 samples in the component list and 2 blocks on the canvas. Then forced `:hover` on all 12 with DevTools (`CSS.forcePseudoState`):
  - the border turned `customeBorder` brown and the ring and shadow appeared;
  - the inner size stayed the same and every element inside kept exactly the same position and size;
  - description line counts didn't change.
- A screenshot of the hovered component list shows the same brown, 2px-looking highlight as before.
- `npx tsc --noEmit` passes. Deleted the test canvas afterwards.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — User reported the hover shift in the component list. Replaced the 2px hover border with a color change plus an inset ring; verified with forced hover.
