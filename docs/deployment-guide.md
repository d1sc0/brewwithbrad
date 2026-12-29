# Deployment Guide

The site deploys to Firebase Hosting project `brewwithbrad` (Project Number: `724597637481`) via `.github/workflows/firebase-deploy.yml`.

## GitHub Repository Setup

1. Push this repository to GitHub with `main` as the default branch.
2. Add the repository secret `FIREBASE_SERVICE_ACCOUNT` containing the Firebase service account JSON key for `brewwithbrad`.
3. Update `site` in `astro.config.mjs`, `siteUrl` in `src/content/site-settings.json`, `Sitemap` in `public/robots.txt`, and `backend.repo` in `public/admin/config.yaml` if using a custom domain or different repo name.

## Build Pipeline

On every push to `main`, the workflow runs:

1. `npm ci`
2. `npm run prebuild`
3. `npm run sync:substack`
4. `npm run build`
5. `FirebaseExtended/action-hosting-deploy@v0` targeting `brewwithbrad` (`live` channel)
