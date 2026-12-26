# GApe

[![CI](https://img.shields.io/github/checks-status/James-Leste/GApe/main?label=CI&logo=vercel)](https://github.com/James-Leste/GApe/commits/main)

**GApe** (Get A Page Easily) is an interactive design tool for creating one-page content, such as a curriculum vitae or a leaflet, for personal and commercial use. Pick ready-made blocks, arrange them on an A4 page, then share it with a link or print it.

**[Open the live app](https://gape-xi.vercel.app)**

## Feature Highlight

### Drag and drop layout

Drag blocks freely within a column or from one column to the other. The remaining blocks make room as you move, and the new layout is saved when you drop.

![Dragging blocks within and between the two columns of a page](readme_images/feature-drag.gif)

### Editable content

Click a block to open its edit panel. Each block type has its own fields, including text, links, images and dates, and the page updates as soon as you save.

![Editing the name, role and description of a project block](readme_images/feature-edit.gif)

### Live sync across windows

Open the same page in several browser windows or on several devices. When you move a block in one, it glides to its new place in the others, with no reload needed.

![A block moved in the left browser window glides to the same place in the right one](readme_images/feature-sync.gif)

## Example

A printed page made with GApe:

![Example of a one-page CV made with GApe](readme_images/example.jpg)

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 14, [React](https://react.dev/) 18, [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) |
| Drag and drop | [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) |
| Database, authentication and live sync | [Supabase](https://supabase.com/) |
| Hosting | [Vercel](https://vercel.com/) |

## System Flow

![Flowchart of the GApe pages, from the start page through authentication to the main page](readme_images/systemdiagram.png)

## Contributing

Contributions are welcome through pull requests. Commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification, for example `feat(editor): add a skills block`.

Further reading:

- [@commitlint/config-conventional](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-conventional)
- [Angular commit message guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines)
