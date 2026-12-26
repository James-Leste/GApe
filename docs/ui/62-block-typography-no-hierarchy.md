# 62 – Block text sizes and icons have no consistent hierarchy

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Blocks |
| Owner | — |
| Depends on | [59](59-fonts-not-applied.md) |
| Related | [14](14-blocks-truncate-text-silently.md) |
| Files | `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

- Card titles range from `text-sm` (publication) to `text-xl` (profile, work, education).
- On the work card, the employment type ("Full-time", `text-base`) is larger than the job title (`text-sm`).
- On the education card, the field of study is `text-xl`, as large as the institution name (visible in the example printout).
- Icons mix lucide icons with hand-drawn SVGs that use a hard-coded `#254d3e` color, at different sizes.
- Images use emoji as alt text.

### Impact

The CV looks uneven, and readers can't scan it quickly because headings don't stand out consistently.

## Solution

### Approach

Define a small type scale for blocks (block title, subtitle, body, meta) and apply it to every block type. Replace the custom SVGs with lucide icons (`MapPin`, `BookOpen`) at one size and color.

### Acceptance criteria

- [ ] All block types use the same type scale.
- [ ] Secondary information is never larger than the title.
- [ ] One icon set, one icon size.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
