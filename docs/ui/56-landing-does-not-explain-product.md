# 56 – Landing page doesn't explain what GApe is

| Field | Value |
| --- | --- |
| Status | Implemented 3544fb1 |
| Priority | P1 |
| Area | Landing page |
| Owner | — |
| Depends on | — |
| Related | [57](57-landing-empty-about-section.md), [58](58-landing-actions-equal-weight.md), [0](0-auth-placeholder-intro-panel.md), [80](80-preview-illustration-is-static.md) |
| Files | `app/page.tsx`, `components/page-preview.tsx`, `app/authentication/layout.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The landing page is a small card with an "@GApe" link to the GitHub repository, which leaves the app. Hovering it shows a card styled like a social profile ("Joined October 2024"). There's no headline, no description of the product and no example of the result.

### Impact

First-time visitors can't tell what the product does or why they should sign up. The most visible link sends them away.

## Solution

### Approach

Build a simple hero section: a headline, one sentence describing the product, a primary "Get started" button, a secondary "Log in" button, and a visual of an example CV (an anonymized version of the README example or the brand-panel preview). Move the GitHub link to a footer.

### Acceptance criteria

- [x] Within a few seconds, a visitor can see what GApe does and what the result looks like.
- [x] The main link leads into the app, not to GitHub.

### Implementation notes

- `app/page.tsx` is now a server component. The old card, the "@GApe" hover card and its "Joined October 2024" text are gone.
- Hero: the headline "Build a one-page CV in minutes.", one sentence that spells out "Get A Page Easily", the primary action (see [58](58-landing-actions-equal-weight.md)), and the CV preview illustration on the right (stacked below the text under 1024px).
- The preview moved from `app/authentication/layout.tsx` to `components/page-preview.tsx` so the login brand panel and the landing page share it. It takes an optional `className`.
- The GitHub link moved to a footer as "Source on GitHub", opening in a new tab.

### Verification

- `npx tsc --noEmit` and `next lint` on the changed files pass.
- Dev server, test account: at 1280px the hero is two columns (text at the left, preview at the right). At 375px everything stacks with no horizontal overflow.
- The logged-out HTML has no link to GitHub other than the footer.
- `/authentication/login` still renders the brand panel with the shared preview.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added the hero, reused the preview illustration and moved the GitHub link to a footer.
