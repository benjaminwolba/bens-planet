// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// SITE_URL lets the same code build a preview on another host.
// NOINDEX=true keeps a preview out of search engines (see scripts/build-htaccess.mjs).
export default defineConfig({
  site: process.env.SITE_URL || 'https://bens-planet.com',
  // WordPress URLs end in a slash (/lyapunov-exponents/). Keeping that means
  // every existing post URL keeps working without a redirect.
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    // $inline$ and $$display$$ LaTeX, rendered to HTML at build time (no client JS).
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
});
