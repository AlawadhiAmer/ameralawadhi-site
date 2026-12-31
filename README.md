# ameralawadhi.ae

Amer Alawadhi's Arabic blog, built with [Astro](https://astro.build). Moved from Wix in December 2026.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # server build in dist/, needs .env.local (see Hosting)
```

## Add a post

Create a file in `src/content/blog/`, named after the post's URL (for example `my-new-review.md` becomes `/post/my-new-review/`):

```md
---
title: "عنوان المقال"
slug: "my-new-review"
description: "وصف قصير يظهر في جوجل وفي بطاقة المقال."
pubDate: 2026-12-20T10:00:00Z
cover: "/images/my-new-review/cover.jpg"
categories: ["technology"]
tags: ["Apple"]
keywords: ["كلمة مفتاحية"]
minutesToRead: 3
---

نص المقال بالـ Markdown.
```

Put images in `public/images/<slug>/`. To embed a YouTube Short, paste:

```html
<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="YouTube video" loading="lazy" allowfullscreen></iframe></div>
```

Set `draft: true` to keep a post off the live site.

## English

The English side of the site lives under `/en/` (pages in `src/pages/en/`). An English post is a normal post with `lang: en`; it appears at `/en/post/<slug>/` and only in English lists. To link an Arabic post and its English version, set `translation:` in each to the other's slug: the language switch and Google's hreflang tags then point between them. English wording for the Work with me page is in `src/data/work-with-me.en.json` (update its numbers when you update the Arabic ones). On the Links page, a link's English title is its `titleEn` in `src/data/links.json` (falls back to `title`).

## URLs

Post URLs match the old Wix ones (`/post/<slug>`), so existing links and Google results keep working.

## Hosting

The site runs on Wix (a Wix-managed headless site) at www.ameralawadhi.ae. Pushing to GitHub does not publish it. To publish, with Node 24.22 or later:

```sh
npm install
npx @wix/cli@latest login      # approve the code with the Wix account that owns the site
npx @wix/cli@latest env pull   # writes .env.local, never commit it
npx @wix/cli@latest build
npx @wix/cli@latest release
```

Pages are rendered on request (`output: 'server'`), because Wix does not serve a folder's `index.html`.

Both forms post to `src/pages/api/contact.ts`, which saves the message in Wix Forms. Wix then emails the site owner. Messages and spam are in the Wix dashboard under Forms.

`netlify.toml` stops Netlify from building, so its last copy of the old site stays as it was.

## Ads

Google AdSense is set by `ADSENSE_PUBLISHER_ID` in `src/consts.ts`. `/ads.txt` is a Wix setting (dashboard, Marketing Integrations, Ads.txt): Wix ignores an `ads.txt` in `public/`. Keep both IDs the same. The ad code loads only on blog posts, so the other pages stay free of ads. The privacy policy (`/privacy`, `/en/privacy`) covers ads, analytics and the forms: update it when any of those change.
