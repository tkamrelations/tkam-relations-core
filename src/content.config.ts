// Sijainti: src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

console.log("--- ASTRO CONFIG: Ladataan editorials-kokoelmaa polusta ./src/content/issues ---");

const editorials = defineCollection({
  loader: glob({ 
    pattern: '**/*.md', 
    base: './src/content/issues' 
  }),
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