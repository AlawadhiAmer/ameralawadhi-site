import { getCollection, type CollectionEntry } from 'astro:content';

export type Lang = 'ar' | 'en';

// Posts in one language, newest first. Arabic is the default, so every
// existing Arabic page keeps listing Arabic posts only.
export async function getPosts(lang: Lang = 'ar') {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.DEV || !data.draft) && data.lang === lang);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// Address of a post in its own language.
export const postUrl = (post: CollectionEntry<'blog'>) =>
  post.data.lang === 'en' ? `/en/post/${post.id}/` : `/post/${post.id}/`;

// Address of the same post in the other language, when there is one.
export async function translationUrl(post: CollectionEntry<'blog'>) {
  const other = post.data.translation;
  if (!other) return undefined;
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  const match = all.find((p) => p.id === other && p.data.lang !== post.data.lang);
  return match ? postUrl(match) : undefined;
}

export const slugify = (s: string) =>
  s.trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\p{L}\p{N}-]/gu, '').replace(/-+/g, '-');

export const formatDate = (d: Date, lang: Lang = 'ar') =>
  d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'ar-AE', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Dubai' });

export const readTime = (minutes: number | undefined, lang: Lang = 'ar') =>
  minutes ? (lang === 'en' ? ` · ${minutes} min read` : ` · ${minutes} دقائق قراءة`) : '';
