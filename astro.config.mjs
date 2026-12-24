// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ameralawadhi.ae',
  integrations: [sitemap({ filter: (page) => !/\/post\/p-[0-9a-f]{8}\/$|\.ae\/reviews\/$/.test(page) })],
  build: { format: 'directory' },
});
