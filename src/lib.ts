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

// The post at /post/<slug>/. Arabic-slug posts also answer at /post/p-<first 8 of wixId>/.
export async function findPost(slug: string | undefined, lang: Lang = 'ar') {
  const posts = await getPosts(lang);
  return posts.find((p) => p.id === slug)
    ?? posts.find((p) => p.data.wixId && !/^[\x00-\x7f]+$/.test(p.id) && slug === `p-${p.data.wixId.slice(0, 8)}`);
}

// Every tag or category in use, as [slug, { name, posts }].
export async function getGroups(kind: 'tags' | 'categories') {
  const groups = new Map<string, { name: string; posts: CollectionEntry<'blog'>[] }>();
  for (const post of await getPosts()) {
    for (const name of post.data[kind]) {
      const slug = slugify(name);
      if (!groups.has(slug)) groups.set(slug, { name, posts: [] });
      groups.get(slug)!.posts.push(post);
    }
  }
  return groups;
}

export async function getPostsUnder(kind: 'tags' | 'categories', slug = '') {
  return (await getGroups(kind)).get(slug) ?? { name: undefined, posts: [] };
}
