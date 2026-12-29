# Brew with Brad

Minimalist, typography-focused personal website for **Brew with Brad** (Speciality coffee educator - Brew better, Know better - enjoy better).

Built with [Astro](https://astro.build/), [Sveltia CMS](https://github.com/sveltia/sveltia-cms), and deployed to Firebase Hosting via GitHub Actions.

## Features

- **Pages**: Home, About, News, Gallery, and Contact, all editable in Markdown/MDX via Sveltia CMS (`/admin/`).
- **Substack Integration**: Build-time RSS sync (`src/scripts/sync-substack.mjs`) and Substack subscription form (`src/components/SubstackNews.astro`).
- **Photo Gallery**: Masonry grid with category filters, build-time EXIF extraction (`exifr`), and an accessible native `<dialog>` lightbox (`src/components/PhotoGallery.astro`).
- **SEO & Accessibility**: Canonical URLs, OpenGraph/Twitter tags, JSON-LD structured data, sitemap generation, and obfuscated email links.
- **Minimalist Design**: Mobile-first modular CSS with light/dark mode toggle and Inter Variable typography.

## Local Development

```bash
npm install
npm run dev
```

## Build & Prebuild

```bash
npm run prebuild
npm run sync:substack
npm run build
```

## Documentation

- [Agent Notes](agent.md)
- [CSS Naming Conventions](docs/css-naming-conventions.md)
- [Sveltia CMS Guide](docs/sveltia-cms.md)
- [Substack Integration Guide](docs/substack-guide.md)
- [Deployment Guide](docs/deployment-guide.md)
