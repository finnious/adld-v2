// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import pages from './src/data/wp/pages.json' with { type: 'json' };

// Pages that WordPress/Yoast marks noindex stay out of the sitemap, as do the thank-you page and ad landing pages.
const noindex = new Set(pages.filter((p) => p.noindex).map((p) => p.url));

// Static site, deployed to Cloudflare (Workers static assets) from ./dist.
// trailingSlash 'always' keeps every URL identical to WordPress (/drainage/french-drains/, /blog/<post>/ ...).
export default defineConfig({
  site: 'https://austindrainagespecialist.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.startsWith('/lp/') && path !== '/thank-you/' && !noindex.has(path);
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
