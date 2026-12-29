# Substack Integration Guide

News overview and newsletter subscription are powered by `src/scripts/sync-substack.mjs` and `src/components/SubstackNews.astro`.

## Activating Substack

Once Brad's Substack publication is live:

1. Open `src/content/site-settings.json` (or edit **Site & Substack Settings** in Sveltia CMS at `/admin/`).
2. Set `substackUrl` to the publication URL, e.g. `https://brewwithbrad.substack.com`.
3. Optionally update `src/content/social-links.json` to remove the `#` prefix from `#Substack` and add the URL.
4. Push to `main` (or run `npm run sync:substack` locally).

## How It Works

- At build time, `sync-substack.mjs` fetches `<substackUrl>/feed` and writes the latest posts to `src/data/substack.json`.
- If `substackUrl` is empty, the site renders a clean "coming soon" state with a link to Instagram.
- When `substackUrl` is set, the subscribe form opens `<substackUrl>/subscribe?email=...` so visitors can confirm their subscription directly on Substack with zero third-party tracking scripts.
