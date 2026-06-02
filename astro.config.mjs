// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Deployed to GitHub Pages at https://maganaluis.github.io/ (user site, root).
export default defineConfig({
  site: 'https://maganaluis.github.io',
  integrations: [mdx(), sitemap()],
});
