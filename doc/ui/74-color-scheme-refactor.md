# 74 – Refactor the site's color scheme

| Field | Value |
| --- | --- |
| Status | Implemented 58dbb0b |
| Priority | P2 |
| Area | Visual system / All pages |
| Owner | — |
| Depends on | — |
| Related | [59](59-fonts-not-applied.md), [60](60-competing-color-systems.md), [61](61-inconsistent-buttons.md), [62](62-block-typography-no-hierarchy.md) |
| Files | `tailwind.config.ts`, `app/globals.css`, `components/ui/{button,tooltip,alert,sheet,sonner,tabs,headerMenu,userInfo}.tsx`, `components/page-preview.tsx`, `components/canvas-list.tsx`, `components/blocks/v2/profile/*.tsx`, `app/page.tsx`, `app/authentication/{layout,auth-card,register/page}.tsx`, `app/user/[userId]/{page,canvas-list,user-info}.tsx`, `app/canvas/mixed-size-lists.tsx`, `app/canvas/share/share_list.tsx`, `app/userdata/unused_page.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

The site has no deliberate color scheme. Colors come from three places that don't agree:

- **A custom beige and green palette** in `tailwind.config.ts`: `customeBG1` `#FAF3EA` (page background), `customeBG2` `#EDE1D1` (panels), `customeBorder` `#A69986` (borders, hover, highlights), `customeText1` `#128149` (logo, links), `customeText2` `#0E3C26` (headings, body text), plus `customeWhite` and `customeGreen`. It is used about 107 times (`customeBorder` 39, `customeText2` 37, `customeBG1` 13, `customeText1` 11, `customeBG2` 7). The `custome` prefix is a misspelling.
- **The shadcn/ui theme variables** in `app/globals.css`: a light-green `--primary` that is almost never used, zinc grays for `--border`, `--muted` and `--secondary`, and a dark theme nobody switches to. `--background` and `--foreground` are also defined twice, once as hex at the top of the file.
- **One-off colors in components**: about 90 Tailwind palette classes (`border-slate-300`, `text-neutral-500/600/700/800`, `text-gray-700`, `bg-green-300` tags, `bg-red-*` errors and warnings) and 24 hard-coded `#254d3e` strokes in block icons.

### Impact

Pages look inconsistent and dated, the brand has no clear identity, and nobody can tell which color to use for new UI. Changing the look means editing hundreds of class names by hand.

## Solution

### Approach

1. **Choose a direction.** The user picks a reference scheme from sample websites with clearly different palettes (listed in Implementation notes). Record the choice and the resulting palette here before writing code.
2. **Define semantic tokens.** One set of named roles, set as CSS variables in `app/globals.css` and exposed through `tailwind.config.ts` using the shadcn names, so existing `components/ui` keep working:
   - surfaces: `background` (page), `card` (blocks, panels), `muted` (secondary panels such as the block picker), `popover`;
   - text: `foreground`, `muted-foreground`;
   - brand: `primary` and `primary-foreground` (main actions, logo, links), `accent` (hover and selection);
   - lines: `border`, `input`, `ring` (focus);
   - status: `destructive`, plus `success` and `warning` if needed (toasts, the page-overflow warning).
3. **Replace every ad-hoc color** with a token: all `custome*` classes, the one-off Tailwind grays and reds, and hard-coded hex values. Then remove the `custome*` entries and the duplicate CSS variables. This finishes [60](60-competing-color-systems.md).
4. **Decide how far the scheme reaches into CV blocks.** The blocks are the user's printed CV, so they should stay print-friendly (white paper, dark text). Only accents such as icons, tags and the hover outline would follow the new brand color.
5. **Check contrast.** Body text, muted text, and text on `primary` must meet WCAG AA (4.5:1, or 3:1 for large text and UI outlines).
6. **Dark mode** is out of scope unless the chosen direction is dark. Either way the token layer makes it possible later.

Roll out page by page (header and auth, landing, dashboard, editor and picker, blocks, share page) so each step can be checked on its own.

### Acceptance criteria

- [x] The chosen direction and the final palette (hex values per token) are recorded in this doc.
- [x] All colors come from the semantic tokens: no `custome*` classes, no hard-coded hex colors, and no raw Tailwind palette classes in `app/` and `components/` (except where a doc-noted exception applies).
- [x] `app/globals.css` defines each variable once.
- [x] Text and key UI elements meet WCAG AA contrast (except the two small links on Base noted under Exceptions, kept at the user's request).
- [ ] Landing, auth, dashboard, editor, share page and print output all use the new scheme, with screenshots before and after. _All pages and print use the scheme and were checked with after screenshots and measurements; no before screenshots were taken (the old palette is described under Problem)._

### Implementation notes

**Sample websites to choose from** (offered 2026-12-16; live sites may have changed since):

| Direction | Reference sites | Character |
| --- | --- | --- |
| Monochrome | [vercel.com](https://vercel.com), [cal.com](https://cal.com) | Black, white and grays only; color only for status. Lets the CV content stand out. |
| Warm paper + one accent | [claude.ai](https://claude.ai), [notion.com](https://www.notion.com) | Off-white or cream background, near-black text, one warm accent (terracotta or orange). Closest in spirit to today's beige, but calmer. |
| Fresh green | [wise.com](https://wise.com), [duolingo.com](https://www.duolingo.com) | Keeps green as the brand color but brighter and more confident: deep forest green with a bright lime highlight (Wise), or a playful saturated green (Duolingo). |
| Professional blue | [linkedin.com](https://www.linkedin.com), [stripe.com](https://stripe.com) | White and light gray surfaces with a trustworthy blue (LinkedIn) or indigo-violet accent (Stripe). Familiar for career tools. |
| Dark chrome | [linear.app](https://linear.app), [figma.com](https://www.figma.com) editor | Near-black UI around a white page, with a violet or blue accent. Makes the CV sheet pop in the editor; the rest of the site needs a dark treatment too. |
| Bold and playful | [mailchimp.com](https://mailchimp.com), [gumroad.com](https://gumroad.com) | Strong yellow or pink with black, chunky contrast. Memorable but loud next to a CV. |
| Career-tool teal | [tealhq.com](https://www.tealhq.com), [kickresume.com](https://www.kickresume.com) | Teal or green-blue on white; what resume builders typically use. |

**Decision (2026-12-16):** the user chose [Catppuccin Latte](https://catppuccin.com/palette), a light background with dark text.

**Palette per token** (official Latte hex values; the variables in `app/globals.css` hold the same colors as space-separated HSL, and Tailwind reads them as `hsl(var(--x) / <alpha-value>)` so opacity modifiers like `bg-primary/10` work):

| Token | Latte color | Hex | Used for |
| --- | --- | --- | --- |
| `background`, `popover` | Base | `#eff1f5` | Page, header, menus, toasts |
| `card` | white (not Latte) | `#ffffff` | Auth card, landing cards, dashboard info card |
| `foreground` (and `*-foreground` on light surfaces) | Text | `#4c4f69` | Headings and body text |
| `muted` | Mantle | `#e6e9ef` | Block picker, "How it works" band, auth side panel |
| `muted-foreground` | Subtext1 | `#5c5f77` | Secondary text |
| `secondary` | Crust | `#dce0e8` | Secondary buttons, mini-preview bars |
| `accent` | Surface0 | `#ccd0da` | Hover and selection backgrounds |
| `border` | Surface1 | `#bcc0cc` | Borders and dividers |
| `input` | Overlay0 | `#9ca0b0` | Input and outline-button borders |
| `primary`, `ring` | Blue | `#1e66f5` | Logo, main buttons, links, focus ring, block icons, tags, block hover outline, page marker, new-block highlight |
| `primary-foreground` | white (not Latte) | `#ffffff` | Text on Blue |
| `destructive` | Red | `#d20f39` | Delete buttons, errors, page-overflow warning |
| `destructive-foreground` | Base | `#eff1f5` | Text on Red |
| `paper` | white (not Latte) | `#ffffff` | CV sheet and blocks |

Contrast (WCAG): Text on Base 7.06:1, Subtext1 on Base 5.53:1, white on Blue 4.91:1, Blue on white 4.91:1, Blue on Base 4.34:1, Base on Red 4.80:1. Base on Blue (4.34:1) was rejected for button text. Subtext0 (4.37:1) and Green (3.34:1 on white) were rejected for text.

**What changed**

- `app/globals.css`: removed the duplicate hex `--background`/`--foreground`, the commented-out dark media query and the unused `--chart-*` variables. `:root` holds the Latte tokens, and `.dark` holds the matching Catppuccin Mocha values (nothing switches to dark mode yet). The body prints on `paper`.
- `tailwind.config.ts`: removed all `custome*` colors and the chart colors, added `paper`, and switched every token to the `<alpha-value>` form.
- Shared UI: the default button is Blue and secondary is Crust with a Surface0 hover. The tooltip is dark Text on Base, the sheet overlay is `foreground/40`, and alert, toast, tabs and the header use the tokens. The dashboard delete buttons drop their `bg-red-600` overrides and use the `destructive` variant.
- Pages: `customeText2` became `foreground`, `customeText1` became `primary`, `customeBG1` became `background`, `customeBG2` became `muted`, and `customeBorder` became `border`. Faded text (`/70`, `/80`) became `muted-foreground`, and faded borders (`/50`, `/60`) became full `border`, because both fell below the contrast targets on Base.
- Editor:
  - The sheet, empty hint, loading and error overlays, and drag handle use `paper`.
  - The hover outline, page-end marker and new-block highlight use Blue. The highlight animation uses `hsl(var(--primary) / …)` keyframes.
  - Drag-over uses `primary/8`.
  - The overflow banner, marker, tab and stripes use `destructive`. The banner text is `foreground` with a red icon, because red text on the red tint was only 4.07:1.
  - Removed the invalid `bg-red-20` class (also in `share_list.tsx`).
- Blocks:
  - The `#254d3e` icon strokes became `currentColor` with `text-primary`.
  - Tags became `bg-primary/10 text-primary` with a `primary/30` border.
  - Gray and black text became `foreground` or `muted-foreground`, gray borders became `border`, and `bg-white` became `bg-paper`.

**Exceptions**

- Blue `#1e66f5` text sits directly on Base in two places: the header "Login" link (signed out) and the "Sign up" / "Log in" link under the auth card. There it is 4.34:1, just under the 4.5:1 AA target. The user chose to keep the exact blue rather than use `#1c5fe4` (4.88:1) or dark text with a blue underline.
- `card` and `primary-foreground` are white, not Latte Base, so blue text on cards and white text on blue buttons pass AA. Skill tags use a 5% blue tint (4.59:1) instead of 10% (4.28:1).

- The CV sheet and blocks use `paper` (pure white) rather than Base so the page prints like paper. Block text uses the Latte Text and Subtext1 colors.
- One raw class remains, `bg-gray-200`, inside commented-out code in `mixed-size-lists.tsx`.
- The Mocha dark theme is defined but not verified. No UI switches to it.

### Verification

Tested on 2026-12-16 on the local dev server (`next dev` on port 3471, with Supabase reached through a local relay because of the corporate proxy), signed in as the test account, at a 1280×800 viewport.

- **Contrast audit:** a script walked every visible text node, blended its color with the real background stack, and checked WCAG AA (4.5:1, or 3:1 for large text). No failures on:
  - landing (26 elements), login (24) and register (26);
  - dashboard, empty (15) and with a canvas (22);
  - editor with 20 blocks (216, after fixing the overflow banner);
  - share page (146).
- **Measured colors** (measured while the brand color was still Mauve, before the switch to Blue; the same elements read `--primary`):
  - Editor: the editor background is Base, the picker Mantle with a Surface1 border, and the sheet white with a Surface1 ring.
  - Editor marker: "End of page 1" is Mauve with Base text.
  - Overflowing page: the banner, dashed line, tab and stripes are Red.
  - Blocks: the hovered block border and inset ring are Mauve, and the drag handle is `paper/90` with Subtext1 icon and Surface1 border.
  - The new-block highlight keyframes resolve to `rgba(136, 57, 239, 0.9)`.
  - Dashboard: outline buttons are Base with an Overlay0 border, and the delete button is Red with Base icon.
  - The account menu is Base with a Surface1 border and Text items.
- **Print** (emulated print media in the editor): the header is hidden, and the body, editor area and sheet are white. Block tags keep their light Mauve tint.
- **Checks:** `tsc --noEmit` is clean, and `next lint` shows only existing warnings (`<img>` and hook dependencies). A search for `custome`, hex colors, `rgb(a)` and raw Tailwind palette classes in `app/`, `components/` and `tailwind.config.ts` finds only the commented-out exception.
- **Blue switch:** on the login page, the logo, "Log in" button (white on blue), "Sign up" link and header "Login" link all render in `#1e66f5`, and the card is white. A search for `8839ef`, `136, 57, 239`, mauve, purple and violet in `app/`, `components/` and `tailwind.config.ts` finds nothing. Signed-in pages were not rechecked after the switch (no Supabase relay running); the numbers for blue on paper (icons 4.91:1, tags 4.59:1) are calculated.
- **Not checked:** drag-over color during a real drag (a CSS value change only), the picker's error state, and the sheet overlay on a narrow screen.
- **Cleanup:** the test canvas "Latte test" was deleted.

## Log

- 2026-12-16 — Opened at the user's request. Surveyed current color usage and listed sample websites for the user to choose a direction.
- 2026-12-16 — The user chose Catppuccin Latte. Defined the Latte tokens (plus Mocha for `.dark`) and a `paper` token, and replaced every `custome*`, raw palette and hex color in `app/` and `components/`.
- 2026-12-16 — Verified every page and print in the browser with a contrast audit. Fixed the faded text and border opacities and the overflow banner text, which fell below AA.
- 2026-12-16 — At the user's request, replaced Mauve with Latte Blue `#1e66f5` for all brand text and highlights. Made cards and button text white and lightened the tag tint to keep AA. The user chose to keep the exact blue on the two small links on Base (4.34:1).
- 2026-12-16 — Committed in 58dbb0b. Marked implemented.
