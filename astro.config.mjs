// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import wix from '@wix/astro';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

// Hosted on Wix (headless). Every page is built ahead of time; only /api/contact runs on the server.
export default defineConfig({
  site: 'https://www.ameralawadhi.ae',
  output: 'static',
  adapter: wixHostingAdapter(),
  integrations: [
    wix({ robots: false }), // keep our own public/robots.txt
    sitemap({ filter: (page) => !/\/post\/p-[0-9a-f]{8}\/$|\.ae\/reviews\/$/.test(page) }),
  ],
  security: { checkOrigin: false }, // Wix's proxy changes the host, and the forms are anonymous
  redirects: { '/blog-feed.xml': '/rss.xml' }, // the old Wix feed address
  build: { format: 'directory' },
});
