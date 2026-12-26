# 60 – Two color systems compete

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Visual system |
| Owner | — |
| Depends on | — |
| Related | [59](59-fonts-not-applied.md), [61](61-inconsistent-buttons.md), [74](74-color-scheme-refactor.md) |
| Files | `tailwind.config.ts`, `app/globals.css`, `components/ui/*.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

`tailwind.config.ts` defines a custom beige and green palette (`customeBG1`, `customeBG2`, `customeBorder`, `customeText1`, `customeText2`; the `custome` prefix is a misspelling). It also keeps the shadcn/ui theme variables: a light-green `--primary` that's almost never used, gray borders, and gray muted text. Components mix both, plus hard-coded colors such as `#254d3e` in block icons and `bg-green-300` for tags. `globals.css` also defines `--background` and `--foreground` twice.

### Impact

Colors are inconsistent across pages, and nobody can tell which color to use for new UI.

## Solution

### Approach

Map the brand palette onto the shadcn theme variables (`--primary` as the dark green, `--secondary` and `--muted` as the beige tones, `--border` as the brown-gray). Remove the duplicate CSS variables, replace hard-coded colors with these tokens, and phase out the `custome*` names.

### Acceptance criteria

- [ ] One documented set of color tokens.
- [ ] No hard-coded hex colors in components.
- [ ] No duplicate CSS variable definitions.

### Implementation notes

_Not started._ The new authentication pages still use `custome*` classes and will need updating when the tokens change.

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — The Catppuccin Latte refactor in [74](74-color-scheme-refactor.md) meets all three acceptance criteria: the `custome*` palette is gone, there are no hex colors in components, and each CSS variable is defined once. Left Open for the user to close.
