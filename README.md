# Houssem Bahri — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript** and plain CSS, exported as a static site and deployed to GitHub Pages.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Editing content

Everything lives in `src/data/`, no component changes needed:

| File | What it holds |
| --- | --- |
| `site.ts` | Name, handle, location, availability badge, email, Formspree key, social links |
| `projects.ts` | Projects (newest first) with dates, stack, store / npm / GitHub links |
| `tech.ts` | Tech stack groups and the "away from the keyboard" activities |

Project icons go in `src/assets/projects/` and are imported at the top of `projects.ts`.

## Structure

```
src/
  app/          layout (fonts, SEO, no-flash theme), page, globals.css
  components/   Header, Hero, Stack, Projects, About, Contact, Footer, ThemeToggle
  data/         all the content
  assets/       project icons
```

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. In the repo: **Settings → Pages → Source → GitHub Actions**.
2. Push to `main`.

The workflow sets `GITHUB_PAGES=true`, which makes `next.config.ts` serve the site under `/portfolio`. If you deploy to a custom domain or a `username.github.io` repo, remove that `basePath`.

The contact form uses [Formspree](https://formspree.io) (`site.ts → formspreeKey`).
