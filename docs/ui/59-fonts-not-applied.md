# 59 – Fonts in use don't match the ones the app loads

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P1 |
| Area | Visual system |
| Owner | — |
| Depends on | — |
| Related | [60](60-competing-color-systems.md), [62](62-block-typography-no-hierarchy.md) |
| Files | `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`, `components/blocks/v2/profile/info-block.tsx`, `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

- `app/layout.tsx` loads the Geist Sans and Geist Mono fonts, but `globals.css` sets the body to `Arial, Helvetica, sans-serif`, so Geist is never used.
- Blocks ask for `font-['Inter']`, and the header uses a `font-inter` class, but Inter is never loaded. Those elements fall back to a different font. In `readme_images/example.jpg` the profile tags render in a serif font.

### Impact

The typography is inconsistent and varies by device, and the CV itself can print with an unintended serif font.

## Solution

### Approach

Pick one font family, e.g. Geist or Inter loaded with `next/font`. Register it in the Tailwind config (`fontFamily.sans`), remove the Arial override, and replace the hard-coded `font-['Inter']` and `font-inter` classes.

### Acceptance criteria

- [x] The app, the blocks and the printed CV all use the chosen font.
- [x] No class refers to a font that isn't loaded.

### Implementation notes

- Chose Geist, which `app/layout.tsx` already loads with `next/font/local`.
- `tailwind.config.ts` maps `fontFamily.sans` and `fontFamily.mono` to the Geist CSS variables, and the body has `font-sans`.
- Removed the `Arial, Helvetica, sans-serif` override from `globals.css`.
- Removed `font-['Inter']` (three places in `info-block.tsx`) and `font-inter` (the header logo).

### Verification

- Dev server: the computed font of the body and the header logo resolves to Geist, and `document.fonts` shows Geist loaded.
- A search finds no other `font-[…]`, `font-inter` or `font-family` in `app/` and `components/`.
- Not checked in a real printout.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Switched the whole app to Geist and removed the Arial and Inter references. Committed in 6b5d3dd.
