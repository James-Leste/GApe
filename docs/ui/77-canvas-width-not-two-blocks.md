# 77 – The canvas is not exactly two blocks wide and changes size on different screens

| Field | Value |
| --- | --- |
| Status | Implemented b8c79c9 |
| Priority | P1 |
| Area | Canvas editor / Share page |
| Owner | — |
| Depends on | — |
| Related | [63](63-editor-and-blocks-not-responsive.md), [73](73-editor-header-overflows-narrow-window.md), [78](78-page-warning-depends-on-display-scale.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/share/share_list.tsx`, `app/globals.css`, `tailwind.config.ts`, `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-25 |

## Problem

### Description

The canvas (the white A4 sheet in the editor at `/canvas/edit/<id>`, and the CV on the share page) should be exactly two blocks wide: two columns of blocks side by side with no spare space and no clipping. On some screens it isn't. The canvas looks shrunk relative to its blocks, or the blocks no longer line up with its edges.

The canvas width and the block width come from unrelated values, so they only match by coincidence:

- **Sheet:** `w-[210mm]` (A4 width) in `app/canvas/mixed-size-lists.tsx`, with `p-2` padding. 210mm is always 793.7 CSS px.
- **Columns:** `StyledList` is `width: 24rem`, and `Parent` places the two columns in a row with `gap: 0.5rem`.
- **Blocks:** every block component in `components/blocks/v2/profile/` has a hard-coded `w-96` (24rem).
- **Share page:** `app/canvas/share/share_list.tsx` uses yet another width, `w-[812px]` with `p-2`.

At the browser's default 16px root font size, two blocks plus the gap and padding come to 2 × 384 + 8 + 16 = 792px. That is close to 793.7px, which is the only reason the editor looks right. Anything that changes the size of `rem` without changing `mm` breaks the match:

- **Larger default font size** (browser setting, OS text scaling, Android font size): `24rem` grows past the sheet. The column wrappers are flex items that can shrink (no `flex-shrink: 0`), so the columns get squeezed while the `w-96` blocks inside them don't. Blocks overflow their columns and the sheet's edges.
- **Smaller default font size:** blocks get narrower but the sheet stays 210mm, leaving empty space around the two columns.
- **Share page:** at 812px, the CV is about 18px wider than the editor sheet, so the same canvas has different margins in the editor and on the share page.

A narrow window adds a separate effect. The sheet doesn't shrink, but the scroll area around it (`min-w-0 flex-1 overflow-auto`) does, so the sheet gets cut off on the right and needs horizontal scrolling. This overlaps with [63](63-editor-and-blocks-not-responsive.md) and [73](73-editor-header-overflows-narrow-window.md).

The exact screen and settings where the user saw the canvas shrink haven't been reproduced yet. The mismatches above are what the code allows, and the first step of the fix should be to confirm which one the user hit.

### Impact

Users building a CV see a different layout depending on their screen and font settings. Blocks can be clipped or overlap the page edge, or the page has uneven empty margins. The share page doesn't match what the owner laid out in the editor. Since the canvas is meant to be a printable one-page CV, a layout that changes between devices undermines the main purpose of the product.

## Solution

### Approach

Make the block width the single source of truth and derive the canvas width from it:

1. **One shared block width.** Define it once, for example as a CSS variable such as `--block-width: 24rem` in `app/globals.css` or a Tailwind theme value, and use it for every block component (replacing `w-96`) and for `StyledList`.
2. **Canvas width from the block width.** Set the sheet width to `2 × block width + column gap + 2 × sheet padding`, using the same variables, in both `mixed-size-lists.tsx` and `share_list.tsx`. Remove `w-[210mm]` and `w-[812px]`.
3. **Columns never shrink.** Add `flex-shrink: 0` to the column wrappers, so a tight container can't squeeze them. If the window is too narrow, the scroll area scrolls instead.
4. **Keep the A4 page check correct.** The one-page check (`PAGE_HEIGHT_PX`, `min-h-[297mm]`, and the `top-[297mm]` page-end markers) assumes a 210mm-wide sheet. Derive the page height from the new width with the A4 ratio (width × 297 / 210) so the dashed page line stays where printing will actually break the page. Then check that print output still fits on one A4 page.

Alternative: keep the sheet at `210mm` and size blocks in `mm` as well, so that two blocks exactly fill A4. That keeps the print mapping trivial, but block text set in `rem` would no longer scale with the block, and every block component's internal sizes were designed around 384px.

### Acceptance criteria

- [x] In the editor, the two columns of blocks fill the sheet exactly: no clipping, no blocks past the sheet's edge, and no extra empty space beside the columns.
- [x] This holds at browser default font sizes of 12px, 16px and 20px, and at 100%, 125% and 150% display scaling.
- [x] The share page shows the canvas at the same width as the editor.
- [x] Making the window narrower than the sheet scrolls the canvas area horizontally; the sheet and columns don't shrink.
- [x] The dashed page-end line and the "Content runs past one page" warning still match where the printed page breaks, and printing still fits one A4 page.

### Implementation notes

- The editor and share view use one sheet width: two 24rem block columns, one gap and two edge gutters. Cards, loading placeholders and the picker use the same block width.
- The columns do not shrink. Narrow viewports scroll horizontally, and the share outline uses an inset ring so it does not change the sheet width.
- The editor's minimum height, dashed line and overflow shading use the sheet's A4 ratio; the overflow warning measures against the line itself. Print keeps the same layout and scales it uniformly to physical A4 width.

### Verification

- Chromium 146, using the editor and share routes with local fixture data: tested all nine combinations of 12px, 16px and 20px root font sizes and device scale factors of 1, 1.25 and 1.5. Measured sheet, column and card edges at wide and 540px viewports, and scrolled to the right edge in both views. The broader mobile editor and header work remains in [63](63-editor-and-blocks-not-responsive.md) and [73](73-editor-header-overflows-narrow-window.md).
- At all three font sizes, verified that the editor's page line matches the A4 ratio and that the warning changes when content crosses it. Both routes generated one-page A4 PDFs for fitting content; over-limit editor fixtures generated two pages. PDF text included every test card and excluded the on-screen warnings and markers.
- `tsc --noEmit` passed. ESLint passed on the app source paths with existing warnings, using the worktree config directly to avoid inheriting the parent checkout's config.

## Log

- 2026-12-25 — Opened at the user's request: the canvas should be exactly two blocks wide, but it shrinks on different screens. Traced the widths in code and found the sheet (`210mm`), columns and blocks (`24rem`) and share page (`812px`) use unrelated units.
- 2026-12-25 — Approved by the user for implementation in a separate worktree.
- 2026-12-25 — Started implementation on `fix/ui-77-canvas-width`.
- 2026-12-25 — Shared the width and gutters across editor and share, and tied the page warning and print layout to the new sheet geometry.
- 2026-12-25 — Verified both views, narrow scrolling and A4 PDF pagination in Chromium using local fixtures.
- 2026-12-25 — Committed the implementation as `b8c79c9` on the worktree branch for pre-merge review.
