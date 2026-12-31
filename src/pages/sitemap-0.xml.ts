// Every public address, for search engines. A new page (not a post) needs a line in PAGES.
import type { APIRoute } from 'astro';
import { getGroups, getPosts, postUrl } from '../lib';

const PAGES = [
  '/', '/مراجعات', '/links', '/blog', '/about', '/work-with-me', '/contact', '/contact/thanks', '/privacy',
  '/en', '/en/reviews', '/en/links', '/en/blog', '/en/about', '/en/work-with-me', '/en/contact', '/en/contact/thanks', '/en/privacy',
];

export const GET: APIRoute = async ({ site }) => {
  const posts = [...(await getPosts('ar')), ...(await getPosts('en'))].map(postUrl);
  const tags = [...(await getGroups('tags')).keys()].map((slug) => `/blog/tags/${slug}`);
  const categories = [...(await getGroups('categories')).keys()].map((slug) => `/blog/categories/${slug}`);
  const urls = [...PAGES, ...posts, ...tags, ...categories].map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
