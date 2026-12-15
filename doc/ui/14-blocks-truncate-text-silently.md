# 14 – Blocks cut off long text without warning

| Field | Value |
| --- | --- |
| Status | Implemented 240118e |
| Priority | P0 |
| Area | Canvas editor / Blocks |
| Owner | — |
| Depends on | — |
| Related | [13](13-editor-no-page-boundary.md), [18](18-block-size-cannot-be-changed.md), [26](26-edit-form-wrong-input-types.md), [72](72-info-block-content-spills-sideways.md) |
| Files | `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Every block has a fixed size: 384px wide (`w-96`) and 236px (large) or 140px (medium) tall. Descriptions are cut to a few lines with `WebkitLineClamp` (3 to 6 lines) and end in "…". The work card's description has no line limit, so it overflows into a scroll area instead, which is also cut off when printed.

### Impact

Users' real CV text is cut off in the final output, and nothing tells them. This is the worst kind of failure for a CV tool.

## Solution

### Approach

Options considered: let blocks grow with their content, or keep fixed sizes and show an overflow badge plus a limit in the edit form.

Decision (user, 2026-12-15): **block width and height don't change. Text that doesn't fit is truncated with a "…" ending.**

- Every block keeps its fixed size (384 × 236px large, 384 × 140px medium) and clips anything outside its border.
- Single-line fields (names, titles, companies, places, dates, contact details, tags) stay on one line and end in "…" when too long.
- Each description fills the space left in its block and ends in "…" on the last line that fits completely. The line count is measured, not hard-coded, so it adapts to optional rows such as "Minor in …".

### Acceptance criteria

- [x] Block width and height never change, whatever the content.
- [x] Text that doesn't fit ends in "…", in the editor, on the share page and in print. No text is cut through the middle of a line, and nothing shows outside the block.
- [x] No scroll bars inside blocks.

### Implementation notes

- New `components/blocks/v2/profile/fill-text.tsx` (`FillText`): a box that takes the height left over in the block's flex column. A `ResizeObserver` divides that height by the text's line height and sets `-webkit-line-clamp` to the number of whole lines that fit, so the "…" always lands on the last complete line. All descriptions use it in place of the fixed `WebkitLineClamp` values (3 to 6), and the work card's description no longer scrolls.
- Every block (`InfoBlock`, `WorkBlock`, `EduBlock`, `ProjectBlock`, `PublicationBlock`, large and medium) has `overflow-hidden` on its outer box, `shrink-0` on its header and footer rows, and `min-w-0` down the flex chain so rows can shrink to the block's width.
- Single-line fields use `truncate`: names, companies, titles, roles, institutions, field, degree, GPA, minor, authors, journal, publication type and year, locations, dates, contact details. Line heights on truncated text went from `leading-none` to `leading-5`/`leading-snug` so descenders aren't clipped. Publication titles keep two lines (`line-clamp-2`).
- Where two fields share a row, the less important one gives way first: dates and publication types take up to 70% of the row, work type up to 35%, GPA up to 25%; location, year and the like truncate in the rest. With normal-length text nothing in the samples is truncated except the parts that really don't fit (the tags after "React", the GitHub URL in its half-width column).
- Removed `min-w-[240px]` wrappers in the project and publication cards that forced rows wider than the block, and the duplicate `min-h-[…]` classes.
- The medium Info block's photo was 128px tall in a 140px block with padding; it now fills the row height (`h-full w-24 object-cover`).
- Leftovers: no word limit was added in the edit form; the medium Education block has room for one description line when "Minor in …" is shown; the medium Publication block has no description, as before. The unused `ProfileCard` and `SkillsCard` were not touched.

### Verification

- `npx tsc --noEmit` passes; `npx next lint` shows only the existing `<img>` warnings.
- Locally (dev server, test account, through a relay for Supabase because of the corporate proxy): created a canvas, added all 10 block variants and filled every text field with long strings through the edit panel (descriptions about 600 characters with a 90-character unbroken word). Then checked each block in the editor, on the share page and under emulated print media:
  - all blocks measure exactly 384 × 236 or 384 × 140;
  - no visible part of any element (after clipping by its overflow-hidden ancestors) lies outside the block's border;
  - every `truncate` element is overflowing and shows "…", and every description's clamped text ends inside its box;
  - no element inside a block can scroll.
- Checked the 10 picker samples with their normal text: same sizes, no unexpected truncation, layout as before. Screenshots of both looked right.
- Deleted the test canvas afterwards.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — User decided: fixed block sizes, truncate overflowing text with "…".
- 2026-12-15 — Implemented `FillText` and truncation in all blocks; verified with long text in the editor, share page and print.
