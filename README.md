# steventomlinson.dev

Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` (free Actions, public repo).

- `npm install`, then `npm run dev` (local) or `npm run build` (output in `dist/`).
- Contact details, booking link, offers and prices: `src/data/site.ts`.
- Blog posts: `src/content/blog/YYYY-MM-DD-slug.md`. URLs are `/blog/YYYY/MM/DD/slug/` (same as the old Jekyll site).
- Base theme: `public/assets/css/style.css`; v1 additions: `src/styles/site.css`.
- One-time setup: Settings -> Pages -> Source: "GitHub Actions".
