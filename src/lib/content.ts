import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts are visible in `npm run dev`, never in production builds.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts', visible);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Rough reading time; display math counts as a few words. */
export function readingTime(body = ''): string {
  const words = body.replace(/\$\$[\s\S]*?\$\$/g, ' x x x x x ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
