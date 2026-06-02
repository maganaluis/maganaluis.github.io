# maganaluis.github.io

Personal site — landing page plus a technical blog (build logs and write-ups). Built with [Astro](https://astro.build) + MDX, deployed to GitHub Pages at **https://maganaluis.github.io/**.

- `/` — landing page (links to each section)
- `/blog/` — post list, `/blog/<slug>/` — individual posts
- Add new top-level sections (e.g. `/resume`, `/papers`) by creating a file/folder under `src/pages/`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/
```

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |

## Writing a post

Add a `.mdx` (or `.md`) file in `src/content/blog/`. It appears on the home page automatically, sorted by date, and is included in the RSS feed.

Frontmatter:

```yaml
---
title: 'Post title'
description: 'One-line summary.'
pubDate: 2026-05-20
tags: ['tag1', 'tag2']
# updatedDate: 2026-06-01   # optional
# heroImage: ./cover.png    # optional
# draft: true               # optional — hides the post from the build
---
```

Images go in `public/img/` and are referenced as `img/your-file.png`.

## Components

Import these at the top of an `.mdx` post and use them inline:

| Component | Use |
| --- | --- |
| `<Figure src="img/x.png" alt="..." caption="..." source="URL" />` | Image/graph with caption and optional source link |
| `<Callout type="note\|tip\|warning" title="...">…</Callout>` | Highlighted aside |
| `<YouTube id="VIDEO_ID" title="..." />` | Responsive YouTube embed |
| `<Gallery images={[{ src, alt, caption }]} />` | Responsive image grid |

```mdx
import Figure from '../../components/Figure.astro';
import Callout from '../../components/Callout.astro';
import YouTube from '../../components/YouTube.astro';
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the site and publishes it to GitHub Pages. The repo's Pages source must be set to **GitHub Actions** (Settings → Pages).

## Structure

```
src/
  components/        Figure, Callout, YouTube, Gallery, Header
  content/blog/      posts (.mdx / .md)
  layouts/           BaseLayout, BlogPost
  pages/
    index.astro      landing page (/)
    blog/index.astro post list (/blog/)
    blog/[...slug].astro  individual posts (/blog/<slug>/)
    rss.xml.js       feed (/rss.xml)
  styles/            global.css
public/              static assets (favicon, images)
astro.config.mjs     site config
```
