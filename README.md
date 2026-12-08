# Ahmad Tawab Faqiri — Portfolio

Personal portfolio for Ahmad Tawab Faqiri, Electrical and Electronics Engineer (power systems,
renewable integration, energy storage and grid stability).

## Stack

- Vite + React 19
- React Router 7 (client-side routes with a `vercel.json` SPA rewrite)
- Tailwind CSS 4
- Light theme by default, dark mode toggle

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Content and assets

- `lib/profile.js` — biography, experience, skills, awards, volunteering, goals and contact links
- `lib/research.js` — research case studies and detail-page content
- `lib/projects.js` — selected project case studies and detail-page content
- `lib/gallery.js` — numbered figure sets for the visual archive
- `public/images/` — portrait, card artwork and figure galleries
- `public/files/` — downloadable articles, reports and training manual

Long-form source material (`Docs/`, `data/`) is intentionally ignored and is not part of the
deployed site.

## Deployment

The repository is ready for Vercel: the build output is `dist/`, and `vercel.json` rewrites every
route back to `index.html` so React Router deep links work.

No API keys, tokens or other credentials are stored in this repository.
