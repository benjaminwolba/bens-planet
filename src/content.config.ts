import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts. One Markdown file per post in src/content/posts/.
 * The file name is the URL: src/content/posts/lyapunov-exponents.md → /lyapunov-exponents/
 * Files starting with "_" are ignored (use them for templates).
 * Math: $inline$ and $$display$$ LaTeX, rendered with KaTeX at build time.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(3).max(120),
    // Used for the meta description, social previews and the post list.
    description: z.string().min(20).max(300),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Benjamin Wolba'),
    // Path under /public, e.g. /visuals/blue-planet.jpg
    cover: z.string().startsWith('/').optional(),
    coverAlt: z.string().default(''),
    tags: z.array(z.string()).default([]),
    // Drafts render in `npm run dev` but never in the production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
