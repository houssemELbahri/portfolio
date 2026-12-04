# Houssem Bahri — Portfolio

Personal portfolio of a mobile engineer, built with **Next.js (App Router)** and **TypeScript**, exported as a static site and deployed to GitHub Pages.

## Pages

| URL | What it is |
| --- | --- |
| `/` | Home: the hero phone (a home screen made of my apps), stats, featured apps, latest articles |
| `/work` | Every project, with filters (apps, games, libraries) |
| `/work/<slug>` | One page per project, laid out like an app's store page |
| `/journal` | The blog |
| `/journal/<slug>` | One article |
| `/about` | Bio, stack, hobbies and the contact form |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Editing content

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Name, location, availability badge, email, Formspree key, social links |
| `src/data/projects.ts` | Projects (newest first): text, icon, links, highlights, screenshots |
| `src/data/tech.ts` | Stack lists and hobbies on the About page |
| `content/journal/*.md` | Journal articles |

### Add a project

Add an object to `PROJECTS` in `src/data/projects.ts`. Put its icon in `src/assets/projects/` and import it at the top of the file. `featured: true` shows it on the home page. Screenshots are optional:

```ts
import home from "@/assets/screens/dineroo-home.png";
// …
screenshots: [{ src: home, caption: "Home & balance" }],
```

### Write an article

Create a Markdown file in `content/journal/`. The file name becomes the URL (`my-post.md` → `/journal/my-post`).

```md
---
title: My article title
description: One sentence shown on cards and in search results.
date: 2026-12-04
tags: React Native, Native modules
project: dineroo        # optional: links the article to a project
draft: true             # visible with `npm run dev`, hidden on the live site
---

Intro paragraph.

## A section

Text with **bold**, *italic*, `code` and [links](https://reactnative.dev).

```ts src/file.ts
const code = "blocks get a title bar";
```

> A tip or pull quote.
```

Remove `draft: true` (or set it to `false`) to publish. Supported Markdown: `##`/`###` headings (each `##` appears in the article's table of contents), paragraphs, bold, italic, inline code, links, images, lists, quotes, code blocks and `---` dividers.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main` (Pages source: **GitHub Actions**). The workflow sets `GITHUB_PAGES=true`, which serves the site under `/portfolio`.

The contact form uses [Formspree](https://formspree.io) (`src/data/site.ts → formspreeKey`).
