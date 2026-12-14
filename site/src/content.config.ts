import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    status: z.enum(['published', 'draft']),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    original_url: z.string().url().optional(),
  }),
});

export const collections = { posts };
