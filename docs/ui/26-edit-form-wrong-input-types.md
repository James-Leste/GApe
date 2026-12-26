# 26 – Edit panel uses one-line text inputs for everything

| Field | Value |
| --- | --- |
| Status | Implemented f03ccf9 |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | [24](24-edit-form-raw-field-labels.md) |
| Related | [14](14-blocks-truncate-text-silently.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/blocks/v2/profile/fields.ts`, `components/blocks/v2/profile/field-input.tsx`, `components/blocks/v2/profile/textarea-field.tsx`, `components/blocks/v2/profile/image-field.tsx`, `components/blocks/v2/profile/date-range-field.tsx`, `components/blocks/v2/profile/date-range.ts` |
| Updated | 2026-12-25 |

## Problem

### Description

Every field is `<Input type="text">`:

- Descriptions are long text squeezed into a single line.
- Images and logos are URL text fields, with no upload or preview.
- Dates are free text such as "Sep 2023 - Present", with no structure.

### Impact

Writing a paragraph in a one-line box is painful. Most users won't have a hosted image URL to paste. Date formats end up inconsistent across blocks.

## Solution

### Approach

Choose the input type from the field schema:

- Description: `Textarea` with a character counter, which also helps with [14](14-blocks-truncate-text-silently.md).
- Image or logo: upload to Supabase storage, with a preview and a URL fallback.
- Date range: start and end month pickers plus a "Present" checkbox, saved as formatted text.
- Email, phone, URL: the matching input types.

### Acceptance criteria

- [x] Descriptions use a multi-line textarea.
- [x] Images can be uploaded and previewed.
- [x] Dates are entered in a structured way and displayed consistently.
- [x] Email, phone and URL fields use the matching input types.

### Implementation notes

- New `FieldInput` (`components/blocks/v2/profile/field-input.tsx`) picks the input from `field.type`. The edit panel in `mixed-size-lists.tsx` renders it in place of the old `<Input type='text'>` and passes `required={field.required}`, so only the fields [25](25-edit-form-all-fields-required.md) marks as required are required. Tags keep the existing `TagInput`; `text` fields stay one-line inputs. The row now aligns to the top (`items-start`, label `py-3`) so labels sit next to the first line of taller inputs.
- `textarea` (`textarea-field.tsx`): the existing `components/ui/textarea.tsx`, 5 rows, resizable, with a counter such as `120 / 160`. Past the limit the counter turns red and says "may be cut off on the card". The limit is soft: longer text is still saved, because cards already end overflowing text in "…" ([14](14-blocks-truncate-text-silently.md)) and a hard `maxLength` would block editing existing longer descriptions.
  - Limits live in the schema as `softLimit` on each description field in `fields.ts`. They were measured, not guessed: realistic CV prose was put into each large block and the longest text that ends without "…" was found by binary search. Measured: Info 133, Education 179, Work 168, Project 130, Publication 304 characters. Limits are rounded down: Info 130, Education 170, Work 160, Project 130, Publication 250 (a two-line publication title takes one description line).
  - Medium blocks show much less (1 to 3 lines, about 54 to 115 characters). The counter follows the large block, since the form doesn't know the block size.
- `image` (`image-field.tsx`): a 64px preview, an "Upload image" button and a URL box. The URL box is the submitted value, so pasting a URL always works. Uploading puts the file's public URL in the box.
  - Uploads go to the existing public bucket `GApe_public` (constant `BLOCK_IMAGE_BUCKET`), at `block_user_assets/<user id>/<random uuid>.<ext>` (`BLOCK_IMAGE_FOLDER`). That bucket and folder were already used by the `uploadfile` branch's upload demo and by the Info block's fallback photo. The test account can upload there today, so no Supabase setup is needed.
  - Only image files up to 5 MB are accepted. Errors are shown under the field: wrong file type, too large, session expired, or "Couldn't upload the image. Try again, or paste an image URL instead."
  - While uploading, the preview shows the local file with a spinner. A URL that doesn't load shows a crossed-out image icon and "Couldn't load an image from this URL."
- `dateRange` (`date-range-field.tsx`, logic in `date-range.ts`): "From" and "To" month and year selects plus a "Present" checkbox, submitted through a hidden input under the field's key.
  - Saved as `August 2015 - May 2019`, `June 2019 - Present`, or just the start date. This matches all three stored templates (Education, Work, Project use full month names). The month may be left empty for a year-only date, e.g. `2019 - 2023`.
  - Stored text is parsed back into the pickers: full or short month names (`Sep`, `Sept.`), `09/2019`, `2019-09`, ISO dates, year only, separators `-`, `–`, `—`, `to`, `until`, and `Present`/`Now`/`Current`. Parsed values are re-saved in the standard format.
  - Text that can't be read (e.g. "Summer 2020") is kept and submitted unchanged until the user picks a date. The field shows "Saved as “Summer 2020”. Pick dates to replace it."
  - The start year is required when the field is required and the stored value was readable. An end date before the start date blocks saving with "The end date must be after the start date."
  - Native selects were used instead of `<input type="month">` (not supported in desktop Firefox and Safari) or the day-based `Calendar`. No new dependencies.
- `email`, `tel`, `url`: `<input type>` of the same name with matching `autoComplete`. The browser now validates email and URL fields on save, e.g. a website without `https://`.
- Leftovers, not in this doc's scope:
  - Uploaded files are never deleted: the bucket has no delete policy for signed-in users, so replacing or clearing a photo leaves the old file in storage. Cleaning up orphaned uploads needs a storage delete policy (e.g. owner can delete `block_user_assets/<own user id>/*`) or a server-side job.
  - Any signed-in user can upload anywhere in `GApe_public`. A policy limiting uploads to the user's own `block_user_assets/<user id>/` folder, an image MIME type and a size limit would be safer. The folder layout already supports it.
  - Line breaks typed in a description are saved, but cards show the text as one paragraph.

### Verification

- `npx tsc --noEmit` passes. `npm run lint` shows no warnings in the new files; the two warnings in `mixed-size-lists.tsx` are the same as on the base branch. `npm run build` succeeds. The new files pass `prettier --check`; `mixed-size-lists.tsx` already failed it on `main` and was not reformatted.
- Node check of `date-range.ts` (26 cases): all three stored template values round-trip unchanged; `Sep 2023 - Present`, `Sep 2019 - Jun 2023`, `Sept. 2019 – Jun. 2023`, `Sep 2023-Present`, `2019-2023`, `09/2019 - 06/2023`, `2019-09 to 2023-06`, `2015-09-01 - 2019-05-15` and `october 2020 until now` parse and format to the standard form, and formatting is stable when parsed again. "Summer 2020", "Present", "Ma 2020 - 2021", "13/2020", three-part ranges and years before 1900 return null, so the original is kept.
- Browser, `next dev -p 3026`: rendered all ten blocks and every Info field plus a Work logo, date range and description through `FieldInput` on a temporary page under `/canvas/share/` (deleted afterwards), because the edit panel itself needs a session and the corporate-proxy middleware issue from `test-account.mdc` redirects signed-in users to login.
  - Description counter: `145 / 130 · may be cut off on the card` in red after typing 145 characters.
  - Date range: unticking "Present" and picking Jun 2021 blocked saving with the end-before-start message; Jun 2025 saved `September 2023 - June 2025`. The submitted form had exactly one key per field. "Summer 2020" showed the note and submitted unchanged.
  - Email/URL: "John Doe" in a URL field blocked saving with "Please enter a URL."
  - Image: a text file and a 6 MB file were rejected with the messages above. Uploading a 1×1 PNG as the signed-in test account filled the URL box with a `GApe_public/block_user_assets/<user id>/<uuid>.png` public URL and the preview loaded. Broken URLs, including ones that fail before hydration, show the fallback icon and message.
- Storage: uploading to `GApe_public/block_user_assets/` works for the test account, but `remove()` deletes nothing (no delete policy), so three 1×1 test PNGs from this check are still in the bucket. They need to be removed from the Supabase dashboard; paths are listed in the PR.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-25 — Approved by user.
- 2026-12-25 — Started on branch `fix/ui-26-edit-form-input-types`, stacked on doc 24's branch.
- 2026-12-25 — Measured how much description text fits in each large block and set the soft limits.
- 2026-12-25 — Added `FieldInput` with textarea, image upload, date range and typed inputs; wired it into the edit panel.
- 2026-12-25 — Verified with tsc, lint, build, a Node check of the date parsing, and a browser check of the inputs. Edit panel itself not reachable because of the proxy middleware issue.
- 2026-12-25 — Merged in [PR #59](https://github.com/James-Leste/GApe/pull/59) as f03ccf9.
