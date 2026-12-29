import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    pubDate: z.date().optional(),
    description: z.string().optional(),
    featureImage: z.string().optional(),
    noindex: z.boolean().optional(),
  }),
});

export const collections = { pages };
