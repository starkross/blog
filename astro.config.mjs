// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { readFileSync } from 'node:fs';

// Shiki has no PromQL grammar; ship our own (src/lib/promql.tmLanguage.json)
const promql = JSON.parse(
  readFileSync(new URL('./src/lib/promql.tmLanguage.json', import.meta.url), 'utf8'),
);

// https://astro.build/config
export default defineConfig({
  // Set this to your production URL (no trailing slash)
  site: 'https://example.com',
  // If the site is NOT hosted at the domain root (e.g. a GitHub Pages
  // project site), add its subpath here: base: '/my-subpath',
  // Pages removed with the travel section
  redirects: {
    '/travel': '/',
    '/travel/kyoto-2026': '/',
    '/blog/notes-from-the-road': '/blog',
    '/blog/tags/travel': '/blog',
  },
  markdown: {
    shikiConfig: { langs: [promql] },
    // $inline$ and $$display$$ math, rendered to static HTML at build time
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
  // MDX inherits the markdown config above
  integrations: [mdx(), sitemap()],
});
