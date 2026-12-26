# 25 – Every field in the edit panel is required

| Field | Value |
| --- | --- |
| Status | Implemented a0fb111 |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | [24](24-edit-form-raw-field-labels.md) |
| Related | [29](29-edit-panel-loses-edits-on-invalid-save.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/blocks/v2/profile/has-text.ts`, `components/blocks/v2/profile/info-block.tsx`, `components/blocks/v2/profile/EducationCard.tsx`, `components/blocks/v2/profile/ExperienceCard.tsx`, `components/blocks/v2/profile/ProjectCard.tsx`, `components/blocks/v2/profile/PublicationCard.tsx`, `components/blocks/v2/profile/ProfileCard.tsx`, `components/blocks/v2/profile/SkillsCard.tsx` |
| Updated | 2026-12-25 |

## Problem

### Description

Every generated `<Input>` has `required`. Optional details such as minor, GPA, employment type or an X handle can't be left empty.

### Impact

Users type filler like "N/A" or "Not enclosed" (visible in the example printout) just to save, and that filler ends up in their CV.

## Solution

### Approach

Mark only the essential fields as required, using the field schema from [24](24-edit-form-raw-field-labels.md). Blocks should hide empty optional fields, including their icons, rather than show blank rows.

### Acceptance criteria

- [x] Optional fields can be left empty.
- [x] Empty optional fields, and their icons, don't appear on the card or in print.
- [x] Required fields are marked clearly in the form.

### Implementation notes

- Edit form (`app/canvas/mixed-size-lists.tsx`), kept small so it merges easily with [26](26-edit-form-wrong-input-types.md):
  - Each input gets `required={field.required}` from the schema instead of a fixed `required`. Unknown stored keys were already `required: false` in `getBlockFields`, so they are optional.
  - Required labels end with a red `*`. It is `aria-hidden`, because the native `required` attribute already makes screen readers say "required".
  - The sheet description reads "Customize your block. Fields marked * are required." whenever the block has a required field. The description is the dialog's accessible description, so screen readers hear it too.
  - An empty tag input submits `""`. It used to be stored as the string `""`, and is now stored as `[]`. Blank tags are dropped.
- The required fields from [24](24-edit-form-raw-field-labels.md) stay as they were, since none looked wrong:
  - Info: name.
  - Education: institution, degree, date range.
  - Work: company, job title, date range.
  - Project: project name.
  - Publication: title, authors, year.
- Cards:
  - New `components/blocks/v2/profile/has-text.ts`. `hasText` treats `null`, `undefined` and whitespace-only strings as empty. Numbers count as filled. `filledTags` returns the non-blank tags, and an empty list when `tags` isn't a list.
  - Each optional field is rendered only if `hasText` is true, together with what belongs to it:
    - Info: the photo, each contact with its icon, the contact grid and the line above it when there are no contacts, and blank tags.
    - Education: the logo, the location, the bordered description box, the field of study, the GPA, and the "Minor in" line.
    - Work: the logo, the employment type, the bordered description box, and the location with its pin icon.
    - Project: the logo, the organization and role with the `|` between them, the whole row when all three are empty, the description box, the location with its pin, the date range, and the whole bottom row when both are empty.
    - Publication: the type chip, the description box, and the journal with its book icon. On the medium card this includes the row's top border.
    - `ProfileCard` (only used by `app/canvas/default.tsx`): the images, the phone and email with their icons, and blank tags.
    - `SkillsCard` (not used anywhere yet): blank category chips, and blank skills, so no stray `|` is left.
  - The date range now has `ml-auto`, so it stays right-aligned when the location next to it is hidden.
  - The share view (`app/canvas/share/share_list.tsx`) and print use the same card components, so they get the same behaviour.
- Decisions:
  - An empty photo or logo is now hidden. Before, it showed the generic placeholder image, because an empty `src` fails to load and the `onError` fallback replaced it. A broken URL still shows the placeholder.
  - When the description is empty, its bordered box is removed. The rows below move up instead of leaving an empty framed area.
  - Required fields are not hidden. This keeps the layout predictable, and they can't be saved empty from the form.
- Leftovers, not fixed here:
  - Native `required` accepts a value of only spaces. Trimming values on save could go with [29](29-edit-panel-loses-edits-on-invalid-save.md).
  - The form still shows only the fields the block already stores ([24](24-edit-form-raw-field-labels.md)). Now that optional fields can be empty, schema fields a block lacks could be offered too, but that is a separate change.
  - The input types are untouched. That is [26](26-edit-form-wrong-input-types.md).

### Verification

- `npx tsc --noEmit` passes. It needs `next-env.d.ts` first, so `npm run build` ran before it.
- `npm run lint` passes with only the existing `react-hooks/exhaustive-deps` and `no-img-element` warnings. `npm run build` succeeds.
- The edited parts pass Prettier. `ExperienceCard`, `EducationCard`, `ProjectCard`, `PublicationCard` and `ProfileCard` pass `prettier --check`. In `mixed-size-lists.tsx`, `info-block.tsx` and `SkillsCard.tsx`, the only Prettier differences are lines that were already there on the base branch.
- A throwaway `tsx` script rendered every card with `react-dom/server`:
  - Each of the ten Info, Education, Work, Project and Publication cards, large and medium, was rendered twice: once with every field filled, and once with every optional field set to blank or whitespace.
  - With blank optional fields, every required value was still shown. No optional value, `<img>`, `<svg>` icon, `|` separator, bordered description box, "Minor in" prefix or empty `<div>`/`<span>` was left.
  - A project with an organization but no role kept the organization without a `|`.
  - `tags: ""` and blank tags render no empty chips, and a numeric value still renders.
  - `ProfileCard` and `SkillsCard` drop blank icons, images, chips and separators.
  - `getBlockFields` marks exactly the schema's required keys as required, and an unknown stored key as optional. The new tag parsing turns `""` into `[]` and `"a, b"` into `["a", "b"]`.
  - The same script against the unchanged base cards reported 31 failures, so the checks do catch the old blank rows and icons.
- Browser: not tried. The doc 24 browser check earlier today was blocked by the corporate-proxy middleware problem in `test-account.mdc`, where signed-in users are sent back to login. So the form's asterisk and empty save were checked only by code reading and the script above.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-25 — Approved by user.
- 2026-12-25 — Started on branch `fix/ui-25-optional-fields`, stacked on `fix/ui-24-edit-form-labels`.
- 2026-12-25 — Made only schema-required inputs required, marked them with an asterisk and a hint, and saved an empty tag input as `[]`.
- 2026-12-25 — Hid empty optional fields with their icons, separators and borders on all profile block cards.
- 2026-12-25 — Verified with tsc, lint, build and a server-render script. Browser check not attempted because of the proxy middleware issue.
- 2026-12-25 — Merged in [PR #58](https://github.com/James-Leste/GApe/pull/58) as a0fb111.
