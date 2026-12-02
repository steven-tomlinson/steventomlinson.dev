import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Posts keep their Jekyll filenames (YYYY-MM-DD-slug.md) so the old
// /blog/YYYY/MM/DD/slug/ URLs stay stable.
const blog = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }).passthrough(),
});

export const collections = { blog };
