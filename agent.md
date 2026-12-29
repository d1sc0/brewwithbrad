# Agent Notes for brewwithbrad

## Project Overview

- Astro v6 static site for **Brew with Brad** (`Speciality coffee educator - Brew better, Know better - enjoy better`)
- Sveltia CMS integration at `/admin/` (`public/admin/config.yaml`)
- Modular, mobile-first CSS with BEM naming in `src/styles/`
- Build-time Substack RSS sync (`src/scripts/sync-substack.mjs`)
- Photo gallery with build-time EXIF extraction (`src/components/PhotoGallery.astro`)
- Deploys to Firebase Hosting (`brewwithbrad` / project number `724597637481`) via GitHub Actions

## Markdown Frontmatter Convention

- Always preserve both opening and closing `---` lines in markdown frontmatter.
- Editable pages live in `src/content/pages/*.mdx`.

## Key Automation

- `npm run prebuild` (`src/scripts/pre-build-sveltia-cms-catches.js`): normalizes CMS-inserted image paths to `../../assets/images/`.
- `npm run sync:substack` (`src/scripts/sync-substack.mjs`): pulls the latest posts from `substackUrl` in `src/content/site-settings.json` into `src/data/substack.json`.
- `npm run build`: runs `astro build` and outputs to `dist/`.

## CSS & Media Query Conventions

- All CSS must be mobile-first (default styles for mobile).
- Only use `@media (min-width: 768px) and (orientation: landscape)` for desktop/landscape overrides.
- Place all media queries at the end of the CSS file.
- Do not use other media queries.

## Writing & Brand Rules

- Keep copy simple, clean, and grounded.
- Never use em dashes (`—`); use spaced hyphens (` - `), commas, or colons instead.
- Do not add logos to the header or layout.

## Documentation Quick Links

- [CSS Naming Conventions](docs/css-naming-conventions.md)
- [Sveltia CMS Guide](docs/sveltia-cms.md)
- [Substack Guide](docs/substack-guide.md)
- [Deployment Guide](docs/deployment-guide.md)
