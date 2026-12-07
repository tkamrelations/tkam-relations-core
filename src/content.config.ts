// Sijainti: src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const editorials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/issues' }),
  schema: z.object({
    issue: z.number().optional(),
    slug: z.string().optional(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    date: z.string().optional(),
    metanarrative: z.string().optional(),
    tags: z.array(z.string()).optional(),
    status: z.string().optional(),
  }),
});

export const collections = {
  editorials,
};