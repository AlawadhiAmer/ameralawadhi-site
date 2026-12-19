import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const slugify = (s: string) =>
  s.trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\p{L}\p{N}-]/gu, '').replace(/-+/g, '-');

export const formatDate = (d: Date) =>
  d.toLocaleDateString('ar-AE', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Dubai' });
