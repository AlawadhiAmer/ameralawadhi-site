import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    seoTitle: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    minutesToRead: z.number().optional(),
    draft: z.boolean().default(false),
    wixId: z.string().optional(),
    // Reviews page (/مراجعات): card label, drawing and colour. All optional.
    reviewCategory: z.string().optional(),
    reviewArt: z.string().optional(),
    reviewColor: z.string().optional(),
    // View count carried over from Wix; used to pick the "most read" post.
    views: z.number().default(0),
  }),
});

export const collections = { blog };
