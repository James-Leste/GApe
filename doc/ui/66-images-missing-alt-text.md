# 66 – Images use emoji or no alt text

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Accessibility / Blocks |
| Owner | — |
| Depends on | — |
| Related | [62](62-block-typography-no-hierarchy.md) |
| Files | `components/blocks/v2/profile/*.tsx`, `components/ui/account-menu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

- Block images use emoji as alt text: `💼` for work logos, `🏫` for education, `🧑🏻‍💻` for projects.
- The large profile block's photo has no `alt` at all.
- The header avatar's alt text is the misspelled "userAvater".

### Impact

Screen readers read out emoji names or file paths instead of useful descriptions.

## Solution

### Approach

Base alt text on the content: "<Company> logo", "<Institution> logo", "Photo of <name>". Use `alt=""` for purely decorative images. Use "Account menu" for the avatar button and `alt=""` for the avatar image itself.

### Acceptance criteria

- [x] Every `<img>` has a meaningful alt text or is explicitly decorative (`alt=""`).
- [x] No emoji in alt text.

### Implementation notes

- Work and project logos: "<company> logo". Education: "<institution> logo".
- Profile photos: "Photo of <name>", in both info-block sizes and `ProfileCard`. The large info block had no `alt` before.
- Small decorative icons next to the phone and email text keep `alt=""`.
- The header avatar has `alt=""` inside a button named "Account menu" ([36](36-account-menu-hover-only.md)).

### Verification

- Dev server, share page: the image alts were "" (avatar), "Photo of John Doe", "Example Corp logo" (twice) and "University of Example logo".
- The `jsx-a11y/alt-text` lint warning is gone.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Replaced emoji and missing alt text with content-based descriptions. Committed in 6b5d3dd.
