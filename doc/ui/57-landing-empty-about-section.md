# 57 – "About" scrolls to an empty full-screen section

| Field | Value |
| --- | --- |
| Status | In progress |
| Priority | P2 |
| Area | Landing page |
| Owner | Grok Build agent |
| Depends on | — |
| Related | [56](56-landing-does-not-explain-product.md), [64](64-full-height-sections-overflow-header.md) |
| Files | `app/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The "About" link scrolls to `#intro`, a full-screen section that contains only the heading "Introduction".

### Impact

Curious visitors scroll into a blank screen, which makes the product look abandoned.

## Solution

### Approach

Fill the section with real content (how it works in three steps, example layouts, the people behind it), or remove both the section and the link until that content exists.

### Acceptance criteria

- [x] No empty sections are reachable from the landing page.

### Implementation notes

- Replaced the empty "Introduction" screen with a "How it works" section: three numbered cards, "Add blocks", "Arrange and fill in" and "Share or print". The copy names the block types that exist in `components/blocks/v2/profile`.
- Removed the "About" link. The new section sits right below the hero and peeks into the first screen on desktop, so it doesn't need a jump link.
- The section is an `<ol>` labelled by its heading.

### Verification

- Dev server: the page has no element with the text "Introduction" and no `#intro` anchor. The accessibility tree shows the "How it works" region with three list items.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Replaced the empty section with "How it works" and removed the "About" link.
