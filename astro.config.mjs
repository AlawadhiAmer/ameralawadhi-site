// @ts-check
import { defineConfig } from 'astro/config';
import wix from '@wix/astro';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

// Hosted on Wix (headless). Pages are rendered on request: Wix hosting doesn't serve
// a folder's index.html, so pages built ahead of time would open as 404.
export default defineConfig({
  site: 'https://www.ameralawadhi.ae',
  output: 'server',
  adapter: wixHostingAdapter(),
  integrations: [wix({ robots: false })], // keep our own public/robots.txt
  security: { checkOrigin: false }, // Wix's proxy changes the host, and the forms are anonymous
  redirects: { '/blog-feed.xml': '/rss.xml' }, // the old Wix feed address
  build: { format: 'directory' },
});
