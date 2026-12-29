# Sveltia CMS Guide

Content is managed with Sveltia CMS at `/admin/`, configured in `public/admin/config.yaml`.

## Editable Collections

- **Pages** (`src/content/pages/*.mdx`): Home, About, News, Gallery, Contact.
- **Photo Gallery** (`src/content/photos.yaml`): Upload photos to `src/assets/images/gallery/` and set optional title, caption, category (`Coffee`, `Barista`, `Education`, `Events`, `Other`), camera, and date.
- **Site & Substack Settings** (`src/content/site-settings.json`): Site title, tagline, SEO description, Substack URL, email, and Instagram details.
- **Main Site Menu** (`src/content/main-nav.json`) and **Footer Menu** (`src/content/footer-nav.json`).
- **Social Links** (`src/content/social-links.json`): Prefix a label with `#` to temporarily hide a link without deleting it.

## GitHub Backend

Update `backend.repo` in `public/admin/config.yaml` to match the final GitHub repository (`owner/repo`).
