# Styling & Naming Conventions

This project follows the modular CSS and BEM conventions established in `hellostu--xyz`.

## CSS Methodology

- **Modular CSS:** Each major component or layout has its own CSS file in `src/styles/`.
- **BEM Naming:** Classes follow `Block__Element--Modifier` (e.g. `.substack-list__card`, `.home-hero__cta--secondary`).
- **Variables & Custom Properties:** All colors are defined as CSS variables on `:root` and `body.dark-mode` in `src/styles/global.css`.
- **Typography:** Uses `@fontsource-variable/inter` for clean, minimalist readability.

## File Structure

- `src/styles/global.css` - Resets, base typography, color tokens, and image alignment utilities.
- `src/styles/[component].css` - Component-specific styles (`navigation.css`, `footer.css`, `substack-news.css`, `photos.css`, `social-links.css`).
- `src/styles/[page].css` - Page-specific styles (`home.css`, `about.css`, `contact.css`).

## Media Query & Responsive CSS Guidelines

- All CSS must be mobile-first: default styles are for mobile.
- For desktop and landscape layouts, always use:
  ```css
  @media (min-width: 768px) and (orientation: landscape) { ... }
  ```
- Place all media queries at the end of the CSS file.
- Do not use other media queries.
