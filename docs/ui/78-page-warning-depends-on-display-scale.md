# 78 – The one-page warning appears on some screens even though the content fits

| Field | Value |
| --- | --- |
| Status | Implemented f263227 |
| Priority | P1 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [13](13-editor-no-page-boundary.md), [75](75-editor-page-top-edge-invisible.md), [77](77-canvas-width-not-two-blocks.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-26 |

## Problem

### Description

In the editor (`/canvas/edit/<id>`), the "Content runs past one page" warning depends on the screen. The user saw it after connecting a laptop to a larger external monitor, although no block crossed the "End of page 1" line. The same canvas showed no warning on the laptop.

**Cause:** the check measures the page end from the dashed line's border, and the browser changes that border's thickness with the display scale.

- The `ResizeObserver` in `mixed-size-lists.tsx` sets `pageOverflow` when the sheet's bottom is more than 0.5px below the bottom of `PageEndMarker`.
- The marker starts 2px above the page end (`top-[calc(var(--canvas-page-height)_-_2px)]`) and relies on its 2px border (`border-t-2`) to reach it exactly.
- Browsers round borders down to whole device pixels. At a scale of 0.9, 2px is 1.8 device pixels, which becomes 1 device pixel, or 1.11px. The marker then ends 0.89px too high.
- The sheet is always at least one page tall, so once that gap exceeds 0.5px the warning appears whatever the content, even on an empty canvas.

What matters is `devicePixelRatio` (OS display scaling × browser zoom), not the monitor's size. The rounding produces false warnings between about 0.67 and 1, and between about 1.33 and 1.5. For example:

| Display scaling | Browser zoom | `devicePixelRatio` | False warning |
| --- | --- | --- | --- |
| 100% | 100% | 1 | No |
| 100% | 90%, 80% or 75% | 0.9, 0.8, 0.75 | Yes |
| 125% | 100% | 1.25 | No |
| 125% | 90% | 1.125 | No |
| 125% | 110% | 1.375 | Yes |
| 150% | 100% | 1.5 | No |
| 150% | 90% | 1.35 | Yes |

So a browser zoomed to 90% shows no warning on a 125% laptop screen, but does on a 100% external monitor. The user's own scaling and zoom have not been confirmed.

This is a regression from [77](77-canvas-width-not-two-blocks.md) (`1571140`). Before it, the check compared the sheet's height with a constant (`PAGE_HEIGHT_PX`), which did not involve the border.

### Impact

Users are told to move or remove blocks from a CV that fits on one page. The line and its tab turn red as well. Because the result changes between screens, the warning can't be trusted when content really does run over.

## Solution

### Approach

Compare the sheet's height with the page height, and leave the marker's border out of the check. The page height follows from the sheet's own width, using the same A4 ratio as `--canvas-page-height`:

```ts
const { width, height } = sheet.getBoundingClientRect()
setPageOverflow(height > (width * 297) / 210 + 0.5)
```

`pageEndRef` and the `markerRef` prop are then unused and can be removed. The marker's appearance doesn't change.

Alternatives:

- **Raise the tolerance** from 0.5px to 1px or more. It hides the symptom, but the check still depends on how a decoration is drawn.
- **Measure the marker's top edge plus 2px.** This also avoids the rounding, but still ties the check to the marker's styling.

### Acceptance criteria

- [x] An empty canvas and a canvas whose blocks end above the page line show no warning at any `devicePixelRatio` from 0.67 to 2.25, including 0.75, 0.8, 0.9, 1.35, 1.375 and 1.4.
- [x] A canvas with a block past the page line shows the warning at all of those scales.
- [ ] The warning stays correct when the window moves between monitors with different scaling, or the browser zoom changes, without a reload.
- [x] The warning still works at root font sizes of 12px, 16px and 20px (see [77](77-canvas-width-not-two-blocks.md)).

### Implementation notes

- `app/canvas/mixed-size-lists.tsx`: the `ResizeObserver` now compares the sheet's height with its width × 297 / 210, plus the same 0.5px tolerance. It no longer reads the dashed line's position.
- Removed `pageEndRef` and the `markerRef` prop of `PageEndMarker`. The markers, stripes and banner look the same as before.
- Leftover: a live change of scale is not tested (see the open criterion). The new check gives the same answer at every tested scale, so a result kept from the previous scale should still be right.

### Verification

- **Setup:** Chromium 146 on Linux, with real display scales set by `--force-device-scale-factor`. The full editor component ran signed in with the test account, on a temporary route because the proxy blocks the auth middleware on `/canvas/edit/<id>`. Block data came from local fixtures, and nothing was written to the database.
- **Before and after:** the old and new editor were each tested at 18 scales from 0.67 to 2.25 with three canvases: empty, last block 40px above the line, and last block 4px past it.
  - Old: false warnings on both fitting canvases at 0.67, 0.75, 0.8, 0.9, 1.35, 1.375 and 1.4. The line ended 0.885px too high at 0.9.
  - New: correct in all 54 cases.
- **Root font sizes:** at scale 0.9 with 12px, 16px and 20px, the warning appeared exactly when the last block was past the page end.
- **Static checks:** `tsc --noEmit` passes. ESLint on the changed file reports no errors, only two existing hook dependency warnings.
- **Testing gotcha:** device scale emulation (DevTools device mode, or Puppeteer's `deviceScaleFactor`) does not reproduce this, because the border stays 2px. Use real browser zoom, OS scaling or `--force-device-scale-factor`.
- **Not tested:** changing zoom or moving between monitors without a reload, other browsers, and the user's own monitor.

## Log

- 2026-12-26 — Opened from a user report: the page warning appears on an external monitor although no block crosses the page line.
- 2026-12-26 — Reproduced in Chromium, traced to border rounding in the check added with [77](77-canvas-width-not-two-blocks.md), and tested the proposed check.
- 2026-12-26 — Implemented at the user's request on `fix/ui-78-page-check-differs-by-screen` and verified in the real editor.
- 2026-12-26 — Merged in #60 (`f263227`).
