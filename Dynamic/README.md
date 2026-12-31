# Akhil Tuluri: Portfolio

React 19 + Vite single-page portfolio.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build at http://localhost:4173
```

## Editing content

Almost everything (bio, experience, projects, links, EmailJS keys) lives in
`src/data/content.js`. Skills are in `src/components/Skills.jsx`.

To add a project: drop a screenshot into `src/assets/projects/` (WebP, about
1400px wide), import it at the top of `content.js`, and add an entry to
`projects`. Set `featured: true` to show it as a large card.

The resume PDF is `public/Akhil_Tuluri_Resume.pdf`. Replace the file to update it.

## Structure

```
src/
  main.jsx            routes (/, /resume, old URLs redirect to sections)
  App.jsx             layout: nav, page, footer
  styles.css          all styles, design tokens at the top
  data/               content and social links
  components/         one file per section
  pages/              Home and Resume
  lib/                Cal.com lazy loader, small hooks
```

## CI/CD

- **CI** (`.github/workflows/ci.yml`): on every pull request and push to `main`,
  GitHub Actions installs dependencies, runs lint, builds, and fails if the
  gzipped JavaScript goes over a 200 KB budget.
- **CD**: Vercel's Git integration deploys automatically. Pull requests get a
  preview URL; merging to `main` deploys to production.

Workflow: branch, open a PR, wait for the green check and the Vercel preview,
then merge.
