// Sijainti: src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const editorials = defineCollection({
  loader: glob({ pattern: 'issues/editorials/*.md', base: './src/content' }),
  schema: z.object({
    issue: z.number(),
    slug: z.string(),
    title: z.string(),
    subtitle: z.string(),
    date: z.string(),
    metanarrative: z.string(),
    tags: z.array(z.string()),
    status: z.string().default('draft-editorial'),
  }),
});

export const collections = {
  editorials,
};